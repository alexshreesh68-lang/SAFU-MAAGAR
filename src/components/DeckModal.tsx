import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import type { DeckSlide } from '../types/studio';
import { SafeImage } from './SafeImage';

interface DeckModalProps {
  open: boolean;
  slides: DeckSlide[];
  onClose: () => void;
}

export function DeckModal({ open, slides, onClose }: DeckModalProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (open) {
      setIndex(0);
      setPlaying(true);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setIndex((prev) => (prev + 1) % slides.length);
      } else if (event.key === 'ArrowLeft') {
        setIndex((prev) => (prev - 1 + slides.length) % slides.length);
      } else if (event.key === ' ') {
        event.preventDefault();
        setPlaying((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, slides.length, onClose]);

  useEffect(() => {
    if (!open || !playing) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [open, playing, slides.length]);

  if (!open || slides.length === 0) return null;

  const slide = slides[index] ?? slides[0];
  const isPaper = slide.tone === 'paper';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Automated studio presentation deck"
      className={`fixed inset-0 z-50 flex flex-col transition-colors duration-300 ${
        isPaper ? 'bg-paper text-paper-ink' : 'bg-canvas text-ink'
      }`}
    >
      {/* Top Deck Bar */}
      <div className="h-16 px-5 sm:px-8 border-b border-current/15 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4 min-w-0">
          <span className="font-display text-base font-extrabold tracking-tight whitespace-nowrap">
            AKA ALEX
          </span>
          <span className="font-mono text-xs tabular-nums opacity-75 whitespace-nowrap" data-testid="deck-counter">
            Slide {slide.number} / {String(slides.length).padStart(2, '0')}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPlaying((prev) => !prev)}
            className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border border-current/20 text-xs sm:text-sm font-medium hover:bg-current/10 cursor-pointer"
          >
            {playing ? (
              <>
                <Pause className="h-4 w-4" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Auto-Play</span>
              </>
            )}
          </button>
          <button
            type="button"
            aria-label="Close presentation deck"
            onClick={onClose}
            className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-current/20 hover:bg-current/10 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Slide Canvas */}
      <div className="flex-1 overflow-y-auto flex items-center">
        <div
          key={slide.id}
          className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center animate-rise"
        >
          <div className="lg:col-span-6 space-y-6">
            <p
              className={`font-mono text-xs sm:text-sm tabular-nums font-medium ${
                isPaper ? 'text-paper-accent' : 'text-accent'
              }`}
            >
              {slide.number} · {slide.kicker}
            </p>
            <div className="space-y-3">
              <h2 className="font-display font-extrabold tracking-tight leading-[0.98] text-[clamp(2.5rem,5vw,4.5rem)]">
                {slide.headline}
              </h2>
              <p className="font-display text-lg sm:text-xl font-semibold opacity-80">
                {slide.smallLead}
              </p>
            </div>
            <p className="text-base sm:text-lg leading-relaxed opacity-75 max-w-[52ch]">
              {slide.body}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6 border-t border-current/15">
              {slide.highlights.map((item) => (
                <div key={item.label} className="min-w-0">
                  <p className="font-mono text-xs opacity-60">{item.label}</p>
                  <p className="font-display text-base sm:text-lg font-bold truncate">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[4/3] max-h-[58vh] rounded-2xl overflow-hidden border border-current/15 bg-black/20">
              <SafeImage
                src={slide.image}
                alt={slide.imageAlt}
                loading="eager"
                className={`h-full w-full object-cover ${slide.imagePosition ?? 'object-top'} ${
                  playing ? 'animate-ken-burns' : ''
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Progress & Slide Controls */}
      <div className="border-t border-current/15 shrink-0">
        <div className="h-1 w-full bg-current/10 overflow-hidden">
          <div
            key={`${slide.id}-${playing}`}
            className={`h-full w-full bg-accent ${playing ? 'animate-progress' : 'scale-x-100'}`}
          />
        </div>
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="hidden sm:flex items-center gap-1.5" role="tablist" aria-label="Jump to slide">
            {slides.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === index}
                aria-label={`Slide ${item.number}: ${item.headline}`}
                onClick={() => setIndex(idx)}
                className={`h-9 min-w-9 px-2 rounded-lg font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                  idx === index
                    ? 'bg-accent text-accent-ink font-semibold'
                    : 'opacity-70 hover:opacity-100 hover:bg-current/10'
                }`}
              >
                {item.number}
              </button>
            ))}
          </div>
          <span className="sm:hidden text-xs font-mono opacity-75">
            Swipe or use arrows
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => setIndex((prev) => (prev - 1 + slides.length) % slides.length)}
              className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-current/20 hover:bg-current/10 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => setIndex((prev) => (prev + 1) % slides.length)}
              className="inline-flex items-center justify-center h-10 px-4 gap-1.5 rounded-lg bg-accent text-accent-ink text-sm font-semibold hover:opacity-90 cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
