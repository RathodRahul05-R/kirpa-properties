"use client";

/**
 * useImageSequence
 * ─────────────────────────────────────────────────────────────────────────────
 * Preloads frames with prioritized early batch loading so the canvas
 * can start rendering immediately without waiting for all 300 images.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { frameSrc } from "@/lib/utils";

export interface ImageSequenceState {
  /** 0–1 loading progress */
  loadProgress: number;
  /** true once enough frames have loaded for seamless initial playback */
  isLoaded: boolean;
  /** Render frame[index] on the canvas */
  drawFrame: (index: number, force?: boolean) => void;
}

type SrcFn = (index: number) => string;

export function useImageSequence(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  total: number = 300,
  srcFn: SrcFn = frameSrc
): ImageSequenceState {
  const imagesRef   = useRef<HTMLImageElement[]>([]);
  const lastIdxRef  = useRef<number>(-1);
  const firstDrawn  = useRef(false);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded,     setIsLoaded]     = useState(false);

  /**
   * Cover-fit draw: renders img onto canvas, filling canvas without stretching.
   */
  const drawFrame = useCallback(
    (index: number, force: boolean = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const clamped = Math.max(0, Math.min(index, total - 1));

      // Skip identical consecutive frames unless canvas was resized
      if (!force && clamped === lastIdxRef.current) return;

      const img = imagesRef.current[clamped];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      lastIdxRef.current = clamped;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      const scale  = Math.max(cw / iw, ch / ih);
      const drawW  = iw * scale;
      const drawH  = ih * scale;
      const dx     = (cw - drawW) / 2;
      const dy     = (ch - drawH) / 2;

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, drawW, drawH);
    },
    [canvasRef, total]
  );

  // ── Preload frames with fast-start threshold & safety timeout ─────────────
  useEffect(() => {
    const images: HTMLImageElement[] = new Array(total);
    let loaded = 0;
    let isMarkedReady = false;

    // Safety timeout: ensure site is marked ready within 1.8s regardless of network delays
    const safetyTimer = setTimeout(() => {
      if (!isMarkedReady) {
        isMarkedReady = true;
        setLoadProgress(1);
        setIsLoaded(true);
      }
    }, 1800);

    // Initial threshold: Once the first 25 frames are loaded (approx 8%),
    // mark ready so the preloader can dismiss smoothly while remaining frames stream in
    const READY_THRESHOLD = Math.min(25, total);

    for (let i = 0; i < total; i++) {
      const img = new Image();
      img.src = srcFn(i);

      img.onload = () => {
        loaded++;
        const currentRatio = loaded / total;
        setLoadProgress((prev) => Math.max(prev, currentRatio));

        // Draw frame 0 as soon as it arrives
        if (i === 0 && !firstDrawn.current) {
          firstDrawn.current = true;
          lastIdxRef.current = -1;
          drawFrame(0);
        }

        // Trigger isLoaded once minimum smooth buffer is reached
        if (loaded >= READY_THRESHOLD && !isMarkedReady) {
          isMarkedReady = true;
          setLoadProgress(1);
          setIsLoaded(true);
          clearTimeout(safetyTimer);
        }
      };

      img.onerror = () => {
        loaded++;
        const currentRatio = loaded / total;
        setLoadProgress((prev) => Math.max(prev, currentRatio));
        if (loaded >= READY_THRESHOLD && !isMarkedReady) {
          isMarkedReady = true;
          setLoadProgress(1);
          setIsLoaded(true);
          clearTimeout(safetyTimer);
        }
      };

      images[i] = img;
    }

    imagesRef.current = images;

    return () => {
      clearTimeout(safetyTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total]);

  return { loadProgress, isLoaded, drawFrame };
}
