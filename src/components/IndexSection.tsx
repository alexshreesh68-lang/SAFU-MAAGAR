import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DECK_INDEX } from '../data/seedData';
import { RevealSection } from './RevealSection';

interface IndexSectionProps {
  onOpenDeck: () => void;
}

const SCALE_PREVIEW = [
  {
    code: '01',
    small: 'Recording · Mixing · Mastering',
    big: 'Music',
    note: 'Crisp studio vocal chains and radio-ready masters formatted for Spotify, YouTube, and live performance.',
  },
  {
    code: '02',
    small: 'Compositing · Motion Titles · FX',
    big: 'VFX',
    note: 'Expressive small-and-big kinetic typography, rhythmic cuts, and layered visual effects synced to every beat.',
  },
  {
    code: '03',
    small: 'Facebook Reels · YouTube Shorts',
    big: 'Shorts',
    note: 'Punchy 9:16 vertical clips engineered for mobile feeds, fast hooks, and consistent studio storytelling.',
  },
  {
    code: '04',
    small: 'Commercials · Posters · Launch Kits',
    big: 'Ads',
    note: 'Future-ready campaign design blending studio photography, sound design, and animated promo graphics.',
  },
];

export function IndexSection({ onOpenDeck }: IndexSectionProps) {
  const [activeCode, setActiveCode] = useState('01');
  const activeScale = SCALE_PREVIEW.find((item) => item.code === activeCode) ?? SCALE_PREVIEW[0];

  return (
    <RevealSection id="index" className="border-b border-line py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs tabular-nums text-accent">
              Section 01 · Summary of Studio Contents
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.04]">
              Every slide of the deck, alive in motion
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenDeck}
            className="inline-flex items-center gap-2 self-start md:self-auto h-11 px-5 rounded-xl border border-line bg-surface text-sm font-medium text-ink hover:border-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Launch 8-Slide Deck
            <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Big & Small Typography Motion Stage */}
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-wrap lg:flex-col gap-2" role="tablist" aria-label="Studio craft pillars">
            {SCALE_PREVIEW.map((item) => {
              const selected = item.code === activeCode;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCode(item.code)}
                  className={`flex items-center justify-between gap-4 px-4 py-3.5 rounded-xl text-left transition-colors cursor-pointer ${
                    selected
                      ? 'bg-accent text-accent-ink font-semibold'
                      : 'bg-canvas/60 text-muted hover:text-ink hover:bg-surface-elevated border border-line'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs tabular-nums">{item.code}</span>
                    <span className="font-display text-base sm:text-lg font-bold tracking-tight">
                      {item.big}
                    </span>
                  </span>
                  <span className={`hidden sm:inline text-xs truncate max-w-[190px] ${selected ? 'text-accent-ink/80' : 'text-muted'}`}>
                    {item.small}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            key={activeScale.code}
            className="lg:col-span-7 lg:pl-6 space-y-4 animate-word-swap"
          >
            <p className="font-mono text-xs sm:text-sm text-accent tracking-wide">
              {activeScale.code} / {activeScale.small}
            </p>
            <p className="font-display font-extrabold tracking-tight text-ink leading-[0.9] text-[clamp(3.5rem,9vw,7.5rem)]">
              {activeScale.big}
            </p>
            <p className="text-base sm:text-lg text-muted max-w-[52ch] leading-relaxed">
              {activeScale.note}
            </p>
          </div>
        </div>

        {/* 01–06 Numbered Editorial Contents Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 pt-2">
          {DECK_INDEX.map((chapter) => (
            <a
              key={chapter.code}
              href={chapter.href}
              className="group pt-5 border-t border-line hover:border-accent transition-colors flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-sm tabular-nums text-accent font-medium">
                  {chapter.code}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-display text-xl font-bold text-ink tracking-tight">
                {chapter.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">{chapter.detail}</p>
            </a>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
