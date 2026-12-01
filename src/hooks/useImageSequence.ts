"use client";

/**
 * useImageSequence
 * ─────────────────────────────────────────────────────────────────────────────
 * Non-blocking progressive image sequence loader with:
 * 1. Immediate Frame 0 rendering on mount (never blocks user interaction).
 * 2. Progressive chunked streaming (protects mobile RAM and GPU from memory spikes).
 * 3. On-demand decode via img.decode() to avoid main thread jank.
 * 4. Safety fallback timeout ensuring UI always unlocks.
 * 5. Full unmount cleanup to prevent mobile Safari/Chrome memory leaks.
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
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const lastIdxRef = useRef<number>(-1);
  const firstDrawn = useRef(false);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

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

      // Skip identical consecutive frames unless forced (e.g. resize)
      if (!force && clamped === lastIdxRef.current) return;

      const img = imagesRef.current[clamped];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      lastIdxRef.current = clamped;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      const scale = Math.max(cw / iw, ch / ih);
      const drawW = iw * scale;
      const drawH = ih * scale;
      const dx = (cw - drawW) / 2;
      const dy = (ch - drawH) / 2;

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, drawW, drawH);
    },
    [canvasRef, total]
  );

  useEffect(() => {
    let isMounted = true;
    const images: (HTMLImageElement | null)[] = new Array(total).fill(null);
    imagesRef.current = images;

    const isTouchOrMobile =
      typeof window !== "undefined" &&
      (window.innerWidth < 1024 ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0);

    // Initial critical buffer threshold to unlock preloader
    const READY_THRESHOLD = isTouchOrMobile ? Math.min(12, total) : Math.min(25, total);
    // Batch size for streaming remaining frames
    const BATCH_SIZE = isTouchOrMobile ? 6 : 16;
    // Delay between background batches in ms (yields to UI/interaction)
    const BATCH_DELAY = isTouchOrMobile ? 60 : 30;

    let loadedCount = 0;
    let isMarkedReady = false;
    let batchTimeoutId: ReturnType<typeof setTimeout> | null = null;

    const markReadyIfThresholdMet = () => {
      if (!isMounted) return;
      if (loadedCount >= READY_THRESHOLD && !isMarkedReady) {
        isMarkedReady = true;
        setLoadProgress(1);
        setIsLoaded(true);
      }
    };

    // Safety fallback timeout: guaranteed to unlock within 1.8s regardless of network
    const safetyTimer = setTimeout(() => {
      if (isMounted && !isMarkedReady) {
        isMarkedReady = true;
        setLoadProgress(1);
        setIsLoaded(true);
      }
    }, 1800);

    // ── 1. Priority Load Frame 0 (renders immediately on mount) ──────────────
    const frame0 = new Image();
    frame0.src = srcFn(0);
    images[0] = frame0;

    const onFrame0Loaded = () => {
      if (!isMounted) return;
      loadedCount++;
      if (!firstDrawn.current) {
        firstDrawn.current = true;
        lastIdxRef.current = -1;
        drawFrame(0, true);
      }
      markReadyIfThresholdMet();
    };

    if (frame0.decode) {
      frame0.decode().then(onFrame0Loaded).catch(onFrame0Loaded);
    } else {
      frame0.onload = onFrame0Loaded;
      frame0.onerror = onFrame0Loaded;
    }

    // ── 2. Load Initial Buffer (Frames 1 .. READY_THRESHOLD - 1) ─────────────
    const loadInitialBuffer = () => {
      for (let i = 1; i < READY_THRESHOLD && i < total; i++) {
        if (!isMounted) return;
        const img = new Image();
        img.src = srcFn(i);
        images[i] = img;

        const onFrameLoaded = () => {
          if (!isMounted) return;
          loadedCount++;
          const ratio = loadedCount / total;
          setLoadProgress((prev) => Math.max(prev, ratio));
          markReadyIfThresholdMet();
        };

        if (img.decode) {
          img.decode().then(onFrameLoaded).catch(onFrameLoaded);
        } else {
          img.onload = onFrameLoaded;
          img.onerror = onFrameLoaded;
        }
      }
    };

    loadInitialBuffer();

    // ── 3. Progressive Background Chunked Streaming for Remaining Frames ─────
    let nextIndex = READY_THRESHOLD;

    const streamNextBatch = () => {
      if (!isMounted || nextIndex >= total) return;

      const endIndex = Math.min(nextIndex + BATCH_SIZE, total);
      for (let i = nextIndex; i < endIndex; i++) {
        if (!isMounted) return;
        const img = new Image();
        img.src = srcFn(i);
        images[i] = img;

        const onBatchFrameLoaded = () => {
          if (!isMounted) return;
          loadedCount++;
          const ratio = loadedCount / total;
          setLoadProgress((prev) => Math.max(prev, ratio));
          markReadyIfThresholdMet();
        };

        if (img.decode) {
          img.decode().then(onBatchFrameLoaded).catch(onBatchFrameLoaded);
        } else {
          img.onload = onBatchFrameLoaded;
          img.onerror = onBatchFrameLoaded;
        }
      }

      nextIndex = endIndex;

      if (nextIndex < total && isMounted) {
        batchTimeoutId = setTimeout(streamNextBatch, BATCH_DELAY);
      }
    };

    // Start background streaming after a brief idle delay
    batchTimeoutId = setTimeout(streamNextBatch, 100);

    // ── Cleanup on unmount (frees memory and listeners) ──────────────────────
    return () => {
      isMounted = false;
      clearTimeout(safetyTimer);
      if (batchTimeoutId) clearTimeout(batchTimeoutId);

      images.forEach((img) => {
        if (img) {
          img.onload = null;
          img.onerror = null;
        }
      });
      imagesRef.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total]);

  return { loadProgress, isLoaded, drawFrame };
}
