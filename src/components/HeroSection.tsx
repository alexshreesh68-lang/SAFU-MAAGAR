import { useEffect, useState } from 'react';
import { ArrowDownRight, Pause, Play, Plus, Presentation } from 'lucide-react';
import { DISCIPLINE_ROTATION, HERO_REEL_SLIDES } from '../data/seedData';
import type { SocialLinks, StudioThemeId } from '../types/studio';
import { SafeImage } from './SafeImage';
import { WaveformCanvas } from './WaveformCanvas';

interface HeroSectionProps {
  links: SocialLinks;
  mediaCount: number;
  shortCount: number;
  autoPlay: boolean;
  theme: StudioThemeId;
  onToggleAutoPlay: () => void;
  onOpenDeck: () => void;
  onOpenAddMedia: () => void;
}

export function HeroSection({
  links,
  mediaCount,
  shortCount,
  autoPlay,
  theme,
  onToggleAutoPlay,
  onOpenDeck,
  onOpenAddMedia,
}: HeroSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (!autoPlay) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const slideTimer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_REEL_SLIDES.length);
    }, 5500);

    const wordTimer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % DISCIPLINE_ROTATION.length);
    }, 2600);

    return () => {
      window.clearInterval(slideTimer);
      window.clearInterval(wordTimer);
    };
  }, [autoPlay]);

  const activeSlide = HERO_REEL_SLIDES[slideIndex];
  const activeDiscipline = DISCIPLINE_ROTATION[wordIndex];

  return (
    <section id="top" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 pt-8 pb-10 lg:pt-12 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left typographic column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-2">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-mono tabular-nums text-muted">
                <span className="text-accent font-medium">{links.website || 'WWW.ALEX'}</span>
                <span aria-hidden="true">/</span>
                <span>AKA ALEX MUSIC</span>
                <span aria-hidden="true">·</span>
                <span>Official Studio</span>
              </div>

              <div className="space-y-2 animate-rise">
                <p className="text-sm sm:text-base font-medium text-muted tracking-wide">
                  Sound, visual effects, and automated releases
                </p>
                <h1 className="font-display font-extrabold tracking-tight text-ink leading-[0.95] text-[clamp(2.85rem,5.4vw,4.85rem)]">
                  Alex Shreesh
                  <span className="block text-accent">Music Studio</span>
                </h1>
              </div>

              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-xs sm:text-sm text-muted shrink-0">Now producing</span>
                <span
                  key={activeDiscipline}
                  className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink animate-word-swap"
                >
                  {activeDiscipline}
                </span>
              </div>

              <p className="text-[15px] sm:text-base leading-relaxed text-muted max-w-[54ch]">
                An animated creative hub for vocals, mixing, VFX typography, short Facebook
                videos, and future ad design — with live YouTube, Spotify, and short-video
                updates built directly in.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onOpenDeck}
                  className="inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-xl bg-accent text-accent-ink text-sm font-semibold hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Presentation className="h-4 w-4" aria-hidden="true" />
                  Auto-Play Deck
                </button>
                <button
                  type="button"
                  onClick={onOpenAddMedia}
                  className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl border border-line bg-surface text-ink text-sm font-medium hover:bg-surface-elevated transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="h-4 w-4 text-accent" aria-hidden="true" />
                  Add Link or Video
                </button>
                <a
                  href="#vault"
                  className="inline-flex items-center gap-1.5 h-12 px-2 text-sm font-medium text-muted hover:text-ink transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Vault
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-line flex items-center gap-4">
              <button
                type="button"
                onClick={onToggleAutoPlay}
                aria-label={autoPlay ? 'Pause hero motion reel' : 'Resume hero motion reel'}
                className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-line bg-surface text-ink hover:border-accent transition-colors shrink-0 cursor-pointer"
              >
                {autoPlay ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <div className="flex-1 min-w-0 overflow-hidden">
                <WaveformCanvas playing={autoPlay} themeKey={theme} />
              </div>
              <span className="font-mono text-xs tabular-nums text-muted whitespace-nowrap shrink-0">
                {autoPlay ? 'Motion On' : 'Paused'}
              </span>
            </div>
          </div>

          {/* Right automated photo showcase */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[380px] sm:min-h-[460px] lg:h-full rounded-2xl overflow-hidden bg-surface border border-line">
              {HERO_REEL_SLIDES.map((slide, idx) => {
                const isActive = idx === slideIndex;
                return (
                  <div
                    key={slide.src}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-700 ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <SafeImage
                      src={slide.src}
                      alt={slide.alt}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      fallbackLabel="ALEX SHREESH"
                      className={`h-full w-full object-cover ${slide.objectPosition} ${
                        isActive && autoPlay ? 'animate-ken-burns' : ''
                      }`}
                    />
                  </div>
                );
              })}

              <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

              <div className="absolute inset-x-0 bottom-0 z-30 p-5 sm:p-6 flex flex-col gap-3">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs tabular-nums text-white/75">
                      Frame {activeSlide.index} / 0{HERO_REEL_SLIDES.length} · AKA ALEX
                    </p>
                    <p className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                      {activeSlide.caption}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero showcase frames">
                    {HERO_REEL_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.index}
                        type="button"
                        role="tab"
                        aria-selected={idx === slideIndex}
                        aria-label={`Show frame ${slide.index}: ${slide.caption}`}
                        onClick={() => setSlideIndex(idx)}
                        className={`h-9 min-w-9 px-2 rounded-lg font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                          idx === slideIndex
                            ? 'bg-accent text-accent-ink font-semibold'
                            : 'bg-black/50 text-white/85 hover:bg-black/75 border border-white/15'
                        }`}
                      >
                        {slide.index}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-0.5 w-full bg-white/20 overflow-hidden rounded-full">
                  <div
                    key={`${slideIndex}-${autoPlay}`}
                    className={`h-full w-full bg-accent ${autoPlay ? 'animate-progress' : 'scale-x-100'}`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column studio overview strip below the hero split */}
        <div className="mt-10 pt-8 border-t border-line grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div className="space-y-1">
            <p className="font-mono text-xs tabular-nums text-muted">01 · Core Pillars</p>
            <p className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-ink">
              4 Studios in 1
            </p>
            <p className="text-sm text-muted">Music, VFX, short FB video, ads</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-xs tabular-nums text-muted">02 · Live Media Vault</p>
            <p className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-ink">
              {String(mediaCount).padStart(2, '0')} Releases
            </p>
            <p className="text-sm text-muted">{shortCount} vertical 9:16 reels ready</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-xs tabular-nums text-muted">03 · Crew Milestone</p>
            <p className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-ink">
              02/04/2025
            </p>
            <p className="text-sm text-muted">MiyaBrinsh & Jacksion promoted</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-xs tabular-nums text-muted">04 · Direct Booking</p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-ink truncate">
              AKA ALEX
            </p>
            <a
              href={`mailto:${links.email}`}
              className="text-sm text-accent hover:underline truncate block"
            >
              {links.email}
            </a>
          </div>
        </div>
      </div>

      {/* Animated marquee divider ribbon */}
      <div className="border-t border-line bg-surface py-3.5 overflow-hidden" aria-hidden="true">
        <div className="animate-marquee flex items-center gap-8 text-sm sm:text-base whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              <span className="font-display text-lg sm:text-xl font-extrabold text-ink tracking-tight">
                ALEX SHREESH MUSIC STUDIO
              </span>
              <span className="text-accent font-mono text-xs">/</span>
              <span className="text-muted">Music Production</span>
              <span className="text-accent font-mono text-xs">/</span>
              <span className="font-display text-lg sm:text-xl font-bold text-ink tracking-tight">
                VFX & Motion
              </span>
              <span className="text-accent font-mono text-xs">/</span>
              <span className="text-muted">Short FB Video & Reels</span>
              <span className="text-accent font-mono text-xs">/</span>
              <span className="font-display text-lg sm:text-xl font-bold text-ink tracking-tight">
                Ad Design
              </span>
              <span className="text-accent font-mono text-xs">/</span>
              <span className="text-muted">YouTube · Spotify · WWW.ALEX</span>
              <span className="text-accent font-mono text-xs">/</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
