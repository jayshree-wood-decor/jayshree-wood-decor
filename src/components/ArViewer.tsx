"use client";

import type { ModelViewerElement } from "@google/model-viewer";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  AR_FINISHES,
  AR_SECTION_ID,
  type ArModel,
  arModelSrc,
  whatsappLink,
} from "@/constants";
import { CubeIcon, WhatsAppIcon } from "./Icons";

type Device = "mobile" | "in-app" | "desktop";

/** Browsers embedded in social apps rarely hand off to AR Quick Look / Scene Viewer. */
const IN_APP = /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Line\/|Snapchat|musical_ly|; wv\)/i;

function detectDevice(): Device {
  const ua = navigator.userAgent;
  const iPadOS = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  if (!/Android|iPhone|iPad|iPod/.test(ua) && !iPadOS) return "desktop";
  return IN_APP.test(ua) ? "in-app" : "mobile";
}

const noSubscribe = () => () => {};

/** Link that reopens this viewer with the same model and finish selected. */
function shareUrl(modelId: string, finishId: string) {
  const url = new URL(window.location.href);
  url.search = new URLSearchParams({ model: modelId, finish: finishId }).toString();
  url.hash = AR_SECTION_ID;
  return url.toString();
}

const formatSize = (m: ArModel) =>
  `${m.size.width} × ${m.size.height} mm` +
  (m.size.thickness ? ` · ${m.size.thickness} mm thick` : "");

/**
 * 3D preview with "View on your wall" AR. Uses <model-viewer>, which picks
 * WebXR / Scene Viewer on Android and AR Quick Look on iOS. The library (and
 * three.js) only loads once the viewer scrolls near the viewport.
 */
export default function ArViewer({
  models,
  productName,
}: {
  models: ArModel[];
  productName: string;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<ModelViewerElement>(null);
  const optionsRef = useRef<HTMLDivElement>(null);
  const [libReady, setLibReady] = useState(false);
  const [chosenModel, setChosenModel] = useState<string | null>(null);
  const [chosenFinish, setChosenFinish] = useState<string | null>(null);
  const [progress, setProgress] = useState({ src: "", value: 0 });
  const [loadedSrc, setLoadedSrc] = useState("");
  const device = useSyncExternalStore<Device | null>(noSubscribe, detectDevice, () => null);
  // Deep links (e.g. from the desktop QR code) preselect a model and finish.
  const search = useSyncExternalStore(noSubscribe, () => window.location.search, () => "");
  const [help, setHelp] = useState(false);
  const [qr, setQr] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const params = new URLSearchParams(search);
  const model =
    models.find((m) => m.id === (chosenModel ?? params.get("model"))) ?? models[0];
  const finishes = AR_FINISHES.filter((f) => model.finishes.includes(f.id));
  const finish =
    finishes.find((f) => f.id === (chosenFinish ?? params.get("finish"))) ?? finishes[0];
  const src = arModelSrc(model, finish);
  const loaded = loadedSrc === src.glb;

  // Load model-viewer lazily when the section approaches the viewport.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        import("@google/model-viewer").then(() => setLibReady(true));
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    const onProgress = (e: Event) =>
      setProgress({
        src: viewer.src ?? "",
        value: (e as CustomEvent<{ totalProgress: number }>).detail.totalProgress,
      });
    const onLoad = () => setLoadedSrc(viewer.src ?? "");
    // If AR fails to start, explain why instead of leaving the user on a blank camera.
    const onArStatus = (e: Event) => {
      if ((e as CustomEvent<{ status: string }>).detail.status === "failed") setHelp(true);
    };
    viewer.addEventListener("progress", onProgress);
    viewer.addEventListener("load", onLoad);
    viewer.addEventListener("ar-status", onArStatus);
    return () => {
      viewer.removeEventListener("progress", onProgress);
      viewer.removeEventListener("load", onLoad);
      viewer.removeEventListener("ar-status", onArStatus);
    };
  }, [libReady]);

  // Keep the selected design visible in the horizontally scrolling mobile list.
  useEffect(() => {
    const list = optionsRef.current;
    const active = list?.querySelector<HTMLElement>('[aria-checked="true"]');
    if (!list || !active) return;
    list.scrollLeft = active.offsetLeft - list.offsetLeft - 2;
  }, [model.id]);

  // Desktop fallback: a QR code that opens this exact model on a phone.
  useEffect(() => {
    if (!help || device !== "desktop") return;
    let cancelled = false;
    import("qrcode")
      .then((QR) =>
        QR.toDataURL(shareUrl(model.id, finish.id), {
          margin: 1,
          width: 360,
          color: { dark: "#2b211a", light: "#ffffff" },
        }),
      )
      .then((url) => {
        if (!cancelled) setQr(url);
      });
    return () => {
      cancelled = true;
    };
  }, [help, device, model.id, finish.id]);

  const openAr = () => {
    const viewer = viewerRef.current;
    if (viewer?.canActivateAR) {
      setHelp(false);
      // Must run inside the tap handler so iOS lets Quick Look open.
      viewer.activateAR();
    } else {
      setHelp(true);
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl(model.id, finish.id));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this link and open it in Chrome or Safari:", shareUrl(model.id, finish.id));
    }
  };

  const enquiry = `Hello Jayshree Wood Decor, I tried the ${productName} "${model.name}" (${model.note}) in ${finish.name} on your website and would like a quote.`;

  return (
    <div ref={sectionRef} className="ar">
      <div className="ar__stage">
        {libReady ? (
          <model-viewer
            ref={viewerRef}
            src={src.glb}
            ios-src={src.usdz}
            alt={`3D model of ${productName}: ${model.name}, ${finish.name}`}
            ar
            // No "scene-viewer": Google's Scene Viewer intent has been failing since
            // Oct 2026 (it opens and closes again), so Android uses WebXR in Chrome.
            ar-modes="webxr quick-look"
            ar-placement="wall"
            ar-scale="fixed"
            camera-controls
            camera-orbit="-30deg 80deg auto"
            environment-image="/models/environment.hdr"
            exposure="1.05"
            shadow-intensity="0.8"
            interaction-prompt="none"
            touch-action="pan-y"
            className="ar__viewer"
          >
            {/* Hide model-viewer's default AR button; we render our own below. */}
            <span slot="ar-button" hidden />
            <span slot="progress-bar" hidden />
            {/* Shown inside the WebXR camera view until the model is placed on a wall. */}
            <div className="ar__xr-hint" role="status">
              Point your phone at a plain, well-lit wall and move it slowly side to side. Tap the
              wall to place the panel.
            </div>
          </model-viewer>
        ) : null}
        {!loaded && (
          <div className="ar__loading" aria-hidden>
            <Image src={model.image} alt="" fill sizes="(max-width: 900px) 100vw, 60vw" className="ar__poster" />
            <span className="ar__progress">
              <span style={{ transform: `scaleX(${Math.max(progress.src === src.glb ? progress.value : 0, 0.05)})` }} />
            </span>
          </div>
        )}
        <span className="ar__size">{formatSize(model)}</span>
      </div>

      <div className="ar__panel">
        <div className="ar__group">
          <span className="mini-title">Design</span>
          <div ref={optionsRef} className="ar__options" role="radiogroup" aria-label="Design">
            {models.map((m) => (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={m.id === model.id}
                className={`ar__option ${m.id === model.id ? "is-active" : ""}`}
                onClick={() => setChosenModel(m.id)}
              >
                <Image
                  src={m.image}
                  alt=""
                  width={48}
                  height={48}
                  sizes="48px"
                  className={`ar__thumb ${m.kind === "moulding" ? "ar__thumb--profile" : ""}`}
                />
                <span className="ar__option-text">
                  <span className="ar__option-name">{m.name}</span>
                  <span className="ar__option-note">{m.note}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="ar__group">
          <span className="mini-title">Finish · {finish.name}</span>
          <div className="ar__swatches" role="radiogroup" aria-label="Finish">
            {finishes.map((f) => (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={f.id === finish.id}
                aria-label={f.name}
                title={f.name}
                className={`ar__swatch ${f.id === finish.id ? "is-active" : ""}`}
                style={{ background: f.color }}
                onClick={() => setChosenFinish(f.id)}
              />
            ))}
          </div>
        </div>

        <div className="ar__actions">
          <button type="button" className="btn btn--dark" onClick={openAr} disabled={!libReady}>
            <CubeIcon /> View on your wall
          </button>
          <a
            href={whatsappLink(enquiry)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline"
          >
            <WhatsAppIcon size={18} /> Get a quote
          </a>
        </div>

        {help && (
          <div className="ar__help" role="status">
            {device === "desktop" ? (
              <>
                {qr && (
                  <Image
                    src={qr}
                    alt="QR code to open this model on your phone"
                    width={180}
                    height={180}
                    unoptimized
                    className="ar__qr"
                  />
                )}
                <p>
                  <strong>Scan with your phone camera</strong> to place this design on your wall at real size. Works on most Android phones and on iPhone / iPad (iOS 12+).
                </p>
              </>
            ) : device === "in-app" ? (
              <>
                <p>
                  <strong>AR can’t open inside this app.</strong> Tap the menu and choose “Open in
                  Chrome” (Android) or “Open in Safari” (iPhone), or copy the link below.
                </p>
                <button type="button" className="btn btn--sm btn--outline" onClick={copyLink}>
                  {copied ? "Link copied" : "Copy link"}
                </button>
              </>
            ) : (
              <p>
                <strong>AR couldn’t start on this device or browser.</strong> On Android, use the
                latest Chrome with Google Play Services for AR installed and allow camera access. On
                iPhone / iPad, use Safari. You can still rotate and zoom the 3D model above.
              </p>
            )}
          </div>
        )}

        <p className="ar__note">
          Shown at real size. Point your camera at a well-lit wall, move the phone slowly until the
          wall is detected, then tap to place. Colours on screen are indicative. Ask us for samples.
        </p>
      </div>
    </div>
  );
}
