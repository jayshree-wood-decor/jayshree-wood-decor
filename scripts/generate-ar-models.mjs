/**
 * Generates the 3D models used by the "View on your wall" AR viewer.
 *
 *   npm run models
 *
 * Outputs, per model and finish, into /public/models:
 *   - <id>-<finish>.glb   glTF for the in-page viewer, Android WebXR and Scene Viewer
 *   - <id>-<finish>.usdz  USDZ for iOS AR Quick Look, anchored to vertical planes (walls)
 *
 * Fluted panels are built from parametric flute profiles. Moulding frames use
 * cross-sections traced from the profile photos in /public/images/profiles.
 * Model and finish definitions are read from src/constants/ar-models.json, so
 * the site and this script always agree on what exists.
 *
 * Coordinates: metres, +Y up, +Z out of the wall (the back of every model sits
 * on z = 0, which is what model-viewer and AR Quick Look press against the wall).
 */

import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { USDZExporter } from "three/examples/jsm/exporters/USDZExporter.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT, "public/models");
const CATALOGUE = JSON.parse(
  await readFile(path.join(ROOT, "src/constants/ar-models.json"), "utf8"),
);

// GLTFExporter reads its merged Blob back through FileReader, which Node lacks.
globalThis.FileReader ??= class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((buf) => {
      this.result = buf;
      this.onloadend?.();
    });
  }
};

const MM = 0.001;
const ZIP_EPOCH = Date.UTC(2026, 0, 1);
process.env.TZ = "UTC";

/* ------------------------------------------------------------------ */
/* Geometry                                                            */
/* ------------------------------------------------------------------ */

/**
 * Sweeps a closed cross-section along a straight run.
 *
 * `polygon` is a counter-clockwise list of [u, v] points in metres: u runs across
 * the part, v out of the wall. `ends(u)` returns [start, end] along the run for a
 * point at `u`, which lets mitred frame pieces shorten towards their inner edge.
 * `place(s, u, v)` maps run/across/out coordinates to a world-space Vector3.
 */
function sweep({ polygon, ends, place, caps }) {
  const positions = [];
  const normals = [];
  const n = polygon.length;
  const edgeNormal = (i) => {
    const [u0, v0] = polygon[i];
    const [u1, v1] = polygon[(i + 1) % n];
    const len = Math.hypot(u1 - u0, v1 - v0) || 1;
    return [(v1 - v0) / len, -(u1 - u0) / len];
  };
  const edgeNormals = polygon.map((_, i) => edgeNormal(i));

  // Smooth across gentle bends (curved flutes), keep hard edges on steps.
  const SMOOTH = Math.cos((40 * Math.PI) / 180);
  const vertexNormal = (edge, vertex) => {
    const own = edgeNormals[edge];
    const other = edgeNormals[vertex === edge ? (edge - 1 + n) % n : vertex % n];
    if (own[0] * other[0] + own[1] * other[1] < SMOOTH) return own;
    const u = own[0] + other[0];
    const v = own[1] + other[1];
    const len = Math.hypot(u, v) || 1;
    return [u / len, v / len];
  };

  const dirOf = (nu, nv) => {
    const origin = place(0, 0, 0);
    return place(0, nu, nv).sub(origin).normalize();
  };

  const pushTri = (verts) => {
    // Enforce winding that agrees with the intended normals.
    const [a, b, c] = verts.map((v) => v.p);
    const face = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a));
    const want = verts[0].n.clone().add(verts[1].n).add(verts[2].n);
    const ordered = face.dot(want) < 0 ? [verts[0], verts[2], verts[1]] : verts;
    for (const v of ordered) {
      positions.push(v.p.x, v.p.y, v.p.z);
      normals.push(v.n.x, v.n.y, v.n.z);
    }
  };

  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const [ui, vi] = polygon[i];
    const [uj, vj] = polygon[j];
    const [si0, si1] = ends(ui);
    const [sj0, sj1] = ends(uj);
    const ni = dirOf(...vertexNormal(i, i));
    const nj = dirOf(...vertexNormal(i, j));
    const a = { p: place(si0, ui, vi), n: ni };
    const b = { p: place(sj0, uj, vj), n: nj };
    const c = { p: place(sj1, uj, vj), n: nj };
    const d = { p: place(si1, ui, vi), n: ni };
    pushTri([a, b, c]);
    pushTri([a, c, d]);
  }

  if (caps) {
    const contour = polygon.map(([u, v]) => new THREE.Vector2(u, v));
    const tris = THREE.ShapeUtils.triangulateShape(contour, []);
    for (const which of [0, 1]) {
      const pts = polygon.map(([u, v]) => place(ends(u)[which], u, v));
      const outward = place(which ? 1 : -1, 0, 0).sub(place(0, 0, 0)).normalize();
      for (const t of tris) pushTri(t.map((k) => ({ p: pts[k], n: outward })));
    }
  }

  return { positions, normals };
}

function toGeometry(parts) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(parts.flatMap((p) => p.positions), 3),
  );
  geometry.setAttribute(
    "normal",
    new THREE.Float32BufferAttribute(parts.flatMap((p) => p.normals), 3),
  );
  return geometry;
}

/* ------------------------------------------------------------------ */
/* Fluted panels                                                       */
/* ------------------------------------------------------------------ */

/** Front-face points (left to right) for one repeat of a flute pattern, in mm. */
function fluteRepeat(flute, pitch, thickness) {
  const top = thickness;
  if (flute.type === "reeded") {
    // Convex rounded ribs: a circular arc of chord `pitch` rising `depth` above the valley.
    const { depth, segments } = flute;
    const r = (pitch * pitch) / (8 * depth) + depth / 2;
    const cy = top - r;
    const half = Math.asin(pitch / 2 / r);
    const pts = [];
    for (let k = 0; k <= segments; k++) {
      const a = -half + (2 * half * k) / segments;
      pts.push([pitch / 2 + r * Math.sin(a), cy + r * Math.cos(a)]);
    }
    return pts;
  }
  // Square-bottomed CNC grooves centred in each repeat.
  const { depth, width } = flute;
  const g0 = (pitch - width) / 2;
  const g1 = g0 + width;
  return [
    [0, top],
    [g0, top],
    [g0, top - depth],
    [g1, top - depth],
    [g1, top],
    [pitch, top],
  ];
}

function flutedPanel(model) {
  const { width, height, thickness } = model.size;
  const flute = model.flute;
  const repeats = Math.max(1, Math.round(width / flute.pitch));
  const pitch = width / repeats;

  const front = [];
  for (let r = 0; r < repeats; r++) {
    for (const [u, v] of fluteRepeat(flute, pitch, thickness)) {
      const x = r * pitch + u;
      const last = front[front.length - 1];
      if (last && Math.abs(last[0] - x) < 1e-6 && Math.abs(last[1] - v) < 1e-6) continue;
      front.push([x, v]);
    }
  }
  // Back face left→right, then the fluted front right→left (counter-clockwise).
  const polygon = [[0, 0], [width, 0], ...front.reverse()].map(([u, v]) => [u * MM, v * MM]);

  const W = width * MM;
  const H = height * MM;
  return toGeometry([
    sweep({
      polygon: ensureCCW(polygon),
      ends: () => [0, H],
      place: (s, u, v) => new THREE.Vector3(u - W / 2, s, v),
      caps: true,
    }),
  ]);
}

/* ------------------------------------------------------------------ */
/* Moulding frames                                                     */
/* ------------------------------------------------------------------ */

/**
 * Traces a profile photo (white cross-section on black, flat back along the
 * bottom edge) into a simplified height field, returned in mm.
 */
async function traceProfile(file, widthMm, thicknessMm) {
  const { data, info } = await sharp(path.join(ROOT, "public", file))
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const heights = [];
  for (let x = 0; x < w; x++) {
    let y = 0;
    while (y < h && data[y * w + x] < 128) y++;
    heights.push(h - y);
  }
  const pts = heights.map((hy, x) => [((x + 0.5) / w) * widthMm, (hy / h) * thicknessMm]);
  return simplify(pts, 0.04);
}

/** Ramer–Douglas–Peucker polyline simplification. */
function simplify(pts, tolerance) {
  if (pts.length < 3) return pts;
  const [ax, ay] = pts[0];
  const [bx, by] = pts[pts.length - 1];
  const len = Math.hypot(bx - ax, by - ay) || 1;
  let worst = 0;
  let index = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i];
    const d = Math.abs((bx - ax) * (ay - py) - (ax - px) * (by - ay)) / len;
    if (d > worst) {
      worst = d;
      index = i;
    }
  }
  if (worst <= tolerance) return [pts[0], pts[pts.length - 1]];
  return [...simplify(pts.slice(0, index + 1), tolerance).slice(0, -1), ...simplify(pts.slice(index), tolerance)];
}

function ensureCCW(polygon) {
  let area = 0;
  for (let i = 0; i < polygon.length; i++) {
    const [x0, y0] = polygon[i];
    const [x1, y1] = polygon[(i + 1) % polygon.length];
    area += x0 * y1 - x1 * y0;
  }
  return area < 0 ? [...polygon].reverse() : polygon;
}

async function mouldingFrame(model) {
  const { width: profileW, thickness } = model.profile;
  const front = await traceProfile(model.profile.image, profileW, thickness);
  // u = 0 is the outer edge of the frame, increasing inwards.
  const polygon = ensureCCW(
    [[0, 0], ...front, [profileW, 0]]
      .filter((p, i, all) => i === 0 || p[0] !== all[i - 1][0] || p[1] !== all[i - 1][1])
      .map(([u, v]) => [u * MM, v * MM]),
  );

  const W = model.size.width * MM;
  const H = model.size.height * MM;
  // Each side runs along its outer edge; mitres pull the ends in by `u`.
  const sides = [
    { length: W, place: (s, u, v) => new THREE.Vector3(s - W / 2, u - H / 2, v) },
    { length: H, place: (s, u, v) => new THREE.Vector3(W / 2 - u, s - H / 2, v) },
    { length: W, place: (s, u, v) => new THREE.Vector3(W / 2 - s, H / 2 - u, v) },
    { length: H, place: (s, u, v) => new THREE.Vector3(u - W / 2, H / 2 - s, v) },
  ];
  const geometry = toGeometry(
    sides.map(({ length, place }) =>
      sweep({ polygon, ends: (u) => [u, length - u], place, caps: false }),
    ),
  );
  // Sit the frame's bottom edge at y = 0 like the panels.
  geometry.translate(0, H / 2, 0);
  return geometry;
}

/* ------------------------------------------------------------------ */
/* Export                                                              */
/* ------------------------------------------------------------------ */

function sceneFor(geometry, model, finish) {
  const material = new THREE.MeshStandardMaterial({
    name: finish.name,
    color: new THREE.Color(finish.color),
    roughness: finish.roughness,
    metalness: 0,
  });
  // A single mesh: AR Quick Look offsets multi-object scenes from the wall.
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = model.name;
  const scene = new THREE.Scene();
  scene.name = model.name;
  scene.add(mesh);
  scene.updateMatrixWorld(true);
  return scene;
}

async function exportModel(geometry, model, finish) {
  const scene = sceneFor(geometry, model, finish);
  const base = path.join(OUT_DIR, `${model.id}-${finish.id}`);

  const glb = await new GLTFExporter().parseAsync(scene, { binary: true });
  await writeFile(`${base}.glb`, Buffer.from(glb));

  // The zip writer stamps entries with Date.now(); pin it so output is reproducible.
  const now = Date.now;
  Date.now = () => ZIP_EPOCH;
  const usdz = await new USDZExporter()
    .parseAsync(scene, {
      quickLookCompatible: true,
      ar: {
        anchoring: { type: "plane" },
        planeAnchoring: { alignment: "vertical" },
      },
    })
    .finally(() => (Date.now = now));
  await writeFile(`${base}.usdz`, Buffer.from(usdz));
}

/**
 * Studio lighting for the in-page 3D preview (AR uses the room's real light).
 * A soft ambient dome plus one raking key light, so shallow flutes and
 * moulding profiles read clearly. Written as an uncompressed Radiance HDR.
 */
function environmentHdr(width = 256, height = 128) {
  // Key light: model-viewer's azimuth 30° is front-right, 35° up.
  const az = (30 * Math.PI) / 180;
  const el = (35 * Math.PI) / 180;
  const key = [Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)];
  const spread = 0.25 ** 2 / 2;
  const pixels = Buffer.alloc(width * height * 4);
  for (let j = 0; j < height; j++) {
    const lat = Math.PI / 2 - ((j + 0.5) / height) * Math.PI;
    for (let i = 0; i < width; i++) {
      const lon = ((i + 0.5) / width) * 2 * Math.PI - Math.PI;
      const dir = [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
      const k = 14 * Math.exp((dir[0] * key[0] + dir[1] * key[1] + dir[2] * key[2] - 1) / spread);
      const ambient = dir[1] > 0 ? 0.7 * (0.55 + 0.45 * dir[1]) : 0.7 * 0.45;
      const rgb = [ambient + k, ambient + k * 0.96, ambient * 0.97 + k * 0.9];
      const max = Math.max(...rgb);
      const o = (j * width + i) * 4;
      if (max < 1e-32) continue;
      const exp = Math.ceil(Math.log2(max));
      const scale = 256 / 2 ** exp;
      rgb.forEach((c, n) => (pixels[o + n] = Math.min(255, Math.floor(c * scale))));
      pixels[o + 3] = exp + 128;
    }
  }
  const header = `#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y ${height} +X ${width}\n`;
  return Buffer.concat([Buffer.from(header, "ascii"), pixels]);
}

await rm(OUT_DIR, { recursive: true, force: true });
await mkdir(OUT_DIR, { recursive: true });
await writeFile(path.join(OUT_DIR, "environment.hdr"), environmentHdr());

let count = 0;
for (const model of CATALOGUE.models) {
  const geometry = model.kind === "fluted" ? flutedPanel(model) : await mouldingFrame(model);
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox;
  const dims = [max.x - min.x, max.y - min.y, max.z - min.z].map((d) => Math.round(d / MM));
  for (const finishId of model.finishes) {
    const finish = CATALOGUE.finishes.find((f) => f.id === finishId);
    if (!finish) throw new Error(`Unknown finish "${finishId}" on ${model.id}`);
    await exportModel(geometry, model, finish);
    count++;
  }
  const tris = geometry.getAttribute("position").count / 3;
  console.log(`${model.id.padEnd(28)} ${dims.join(" × ")} mm  ${tris} triangles`);
}
console.log(`\nWrote ${count * 2} files to ${path.relative(ROOT, OUT_DIR)}/`);
