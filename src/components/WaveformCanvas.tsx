import { useEffect, useRef } from 'react';

interface WaveformCanvasProps {
  playing: boolean;
  themeKey: string;
  className?: string;
}

export function WaveformCanvas({
  playing,
  themeKey,
  className = '',
}: WaveformCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const playingRef = useRef(playing);
  playingRef.current = playing;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let isVisible = true;
    let phase = 0;
    let lastTime = 0;

    const readColors = () => {
      const styles = getComputedStyle(document.documentElement);
      const accent = styles.getPropertyValue('--studio-accent').trim() || '#f27d24';
      const muted = styles.getPropertyValue('--studio-muted').trim() || '#b0a79d';
      return { accent, muted };
    };

    let colors = readColors();

    const draw = (time: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      if (time - lastTime >= 34) {
        lastTime = time;
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = Math.max(120, Math.floor(rect.width));
        const height = Math.max(32, Math.floor(rect.height));

        if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
          canvas.width = width * dpr;
          canvas.height = height * dpr;
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        const barCount = Math.max(24, Math.min(56, Math.floor(width / 8)));
        const gap = 4;
        const barWidth = Math.max(2, (width - gap * (barCount - 1)) / barCount);
        const midY = height / 2;

        if (playingRef.current && !reducedMotion) {
          phase += 0.085;
        }

        for (let i = 0; i < barCount; i += 1) {
          const norm = i / (barCount - 1);
          const envelope = Math.sin(norm * Math.PI);
          const waveA = Math.sin(i * 0.42 + phase);
          const waveB = Math.cos(i * 0.21 - phase * 1.4);
          const energy = playingRef.current && !reducedMotion
            ? 0.22 + 0.78 * Math.abs(waveA * 0.62 + waveB * 0.38) * (0.4 + 0.6 * envelope)
            : 0.28 + 0.36 * envelope * Math.abs(Math.sin(i * 0.55));
          const barHeight = Math.max(4, energy * (height - 4));
          const x = i * (barWidth + gap);
          const y = midY - barHeight / 2;

          ctx.fillStyle = i % 5 === 0 || (norm > 0.28 && norm < 0.72 && energy > 0.58)
            ? colors.accent
            : colors.muted;
          ctx.globalAlpha = i % 5 === 0 ? 0.92 : 0.36 + energy * 0.38;
          ctx.beginPath();
          ctx.roundRect(x, y, barWidth, barHeight, 1.5);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !rafId && !reducedMotion) {
          colors = readColors();
          rafId = window.requestAnimationFrame(draw);
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(canvas);
    draw(performance.now());

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [themeKey]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="studio-waveform"
      aria-hidden="true"
      className={`block w-full max-w-full min-w-0 h-11 ${className}`}
    />
  );
}
