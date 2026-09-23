/**
 * 3D / AR models for the "View on your wall" viewer.
 * Edit ar-models.json, then run `npm run models` to regenerate /public/models.
 */

import catalogue from "./ar-models.json";

export type ArFinish = {
  id: string;
  name: string;
  /** Swatch and material colour. */
  color: string;
  roughness: number;
};

export type ArModelKind = "fluted" | "moulding";

export type ArModel = {
  id: string;
  kind: ArModelKind;
  name: string;
  note: string;
  /** Catalogue photo the model is based on. */
  image: string;
  /** Overall size in mm (thickness only for panels). */
  size: { width: number; height: number; thickness?: number };
  finishes: string[];
};

export const AR_FINISHES: ArFinish[] = catalogue.finishes;

export const AR_MODELS: ArModel[] = catalogue.models.map(
  ({ id, kind, name, note, image, size, finishes }) => ({
    id,
    kind: kind as ArModelKind,
    name,
    note,
    image,
    size,
    finishes,
  }),
);

export const arModelsFor = (kind: ArModelKind) => AR_MODELS.filter((m) => m.kind === kind);

/** GLB for the page viewer and Android; USDZ (wall-anchored) for iOS Quick Look. */
export const arModelSrc = (model: ArModel, finish: ArFinish) => ({
  glb: `/models/${model.id}-${finish.id}.glb`,
  usdz: `/models/${model.id}-${finish.id}.usdz`,
});

/** Anchor for the viewer section; QR codes deep-link here. */
export const AR_SECTION_ID = "view-on-your-wall";

/** Which AR models to offer on each product category page. */
export const AR_CATEGORY_KINDS: Record<string, ArModelKind> = {
  "cnc-manufacturing": "fluted",
  mouldings: "moulding",
};
