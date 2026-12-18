import { useEffect, useState } from 'react';
import { ArrowUpRight, Play, Plus, Trash2, X } from 'lucide-react';
import type { MediaFilter, MediaItem, SocialLinks } from '../types/studio';
import {
  filterMediaItems,
  getCategoryLabel,
  getPlatformLabel,
  parseMediaUrl,
  sanitizeExternalUrl,
} from '../utils/studioLogic';
import { RevealSection } from './RevealSection';
import { SafeImage } from './SafeImage';

interface MediaVaultProps {
  items: MediaItem[];
  links: SocialLinks;
  onOpenAddMedia: () => void;
  onOpenLinks: () => void;
  onDeleteMedia: (id: string) => void;
}

const FILTERS: { id: MediaFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'spotify', label: 'Spotify' },
  { id: 'short-video', label: 'Short Video' },
  { id: 'vfx-ads', label: 'VFX & Ads' },
];

export function MediaVault({
  items,
  links,
  onOpenAddMedia,
  onOpenLinks,
  onDeleteMedia,
}: MediaVaultProps) {
  const [filter, setFilter] = useState<MediaFilter>('all');
  const [activeItem, setActiveItem] = useState<MediaItem | null>(null);

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem]);

  const filtered = filterMediaItems(items, filter);
  const wideItems =
    filter === 'short-video' ? [] : filtered.filter((item) => item.category !== 'short-video');
  const shortItems = filtered.filter((item) => item.category === 'short-video');

  const channelLinks = [
    { label: 'YouTube', href: sanitizeExternalUrl(links.youtube), hint: 'Official videos & Shorts' },
    { label: 'Spotify', href: sanitizeExternalUrl(links.spotify), hint: 'Singles & artist profile' },
    { label: 'Facebook', href: sanitizeExternalUrl(links.facebook), hint: 'Short FB videos & Reels' },
    { label: 'Instagram', href: sanitizeExternalUrl(links.instagram), hint: 'Studio clips & promos' },
  ];

  const activeParsed = activeItem
    ? parseMediaUrl(activeItem.uploadedVideoUrl || activeItem.url)
    : null;

  return (
    <RevealSection id="vault" className="border-b border-line py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-12">
        {/* Heading + Add CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs tabular-nums text-accent">
              Section 02 · Releases, Links & Short Videos
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.04]">
              YouTube, Spotify & Short Video Vault
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Play embedded releases and vertical FB reels right inside the site. Paste any new
              YouTube, Spotify, or short video link anytime to expand the studio catalog.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAddMedia}
            className="inline-flex items-center justify-center gap-2 self-start lg:self-auto h-11 px-5 rounded-xl bg-accent text-accent-ink text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Media Link
          </button>
        </div>

        {/* Official Channel Links Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-line divide-y lg:divide-y-0 lg:divide-x divide-line">
          {channelLinks.map((channel) => (
            <a
              key={channel.label}
              href={channel.href ?? '#vault'}
              target={channel.href ? '_blank' : undefined}
              rel={channel.href ? 'noopener noreferrer' : undefined}
              onClick={
                channel.href
                  ? undefined
                  : (e) => {
                      e.preventDefault();
                      onOpenLinks();
                    }
              }
              className="group py-4 sm:py-5 px-2 sm:px-5 flex items-center justify-between gap-3 hover:bg-surface transition-colors"
            >
              <div className="min-w-0">
                <p className="font-display text-base sm:text-lg font-bold text-ink tracking-tight truncate">
                  {channel.label}
                </p>
                <p className="text-xs text-muted truncate">{channel.hint}</p>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-muted group-hover:text-accent shrink-0 transition-colors"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter studio vault"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-surface border border-line"
          >
            {FILTERS.map((tab) => {
              const selected = filter === tab.id;
              const count = filterMediaItems(items, tab.id).length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(tab.id)}
                  className={`h-9 px-3.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-accent text-accent-ink font-semibold'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {tab.label}{' '}
                  <span className="font-mono text-xs tabular-nums opacity-75">{count}</span>
                </button>
              );
            })}
          </div>
          <p className="text-xs sm:text-sm font-mono tabular-nums text-muted" data-testid="vault-count">
            Showing {filtered.length} of {items.length} items
          </p>
        </div>

        {/* Empty State */}
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-line bg-surface p-10 text-center space-y-4">
            <p className="font-display text-xl font-bold text-ink">
              No items in this category yet
            </p>
            <p className="text-sm text-muted max-w-md mx-auto">
              Add a YouTube link, Spotify track, Facebook Reel, or direct MP4 clip from Studio
              Manager.
            </p>
            <button
              type="button"
              onClick={onOpenAddMedia}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-accent text-accent-ink text-sm font-semibold cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add First Item
            </button>
          </div>
        )}

        {/* Widescreen Bento (YouTube, Spotify, VFX & Ads) */}
        {wideItems.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wideItems.map((item, idx) => {
              const isHeroTile = filter === 'all' && idx === 0 && wideItems.length >= 3;
              return (
                <article
                  key={item.id}
                  data-testid="vault-item"
                  className={`group flex flex-col gap-3.5 ${
                    isHeroTile ? 'md:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveItem(item)}
                    aria-label={`Open ${item.title}`}
                    className={`relative w-full overflow-hidden rounded-2xl border border-line bg-surface text-left cursor-pointer ${
                      isHeroTile ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <SafeImage
                      src={item.coverImage}
                      alt={item.title}
                      fallbackLabel={item.title}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                    <span className="absolute bottom-4 right-4 inline-flex items-center justify-center h-11 w-11 rounded-full bg-accent text-accent-ink transition-transform duration-200 group-hover:scale-105">
                      <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                    <span className="absolute bottom-4 left-4 font-mono text-xs tabular-nums text-white/90">
                      {item.duration}
                    </span>
                  </button>

                  <div className="flex items-start justify-between gap-3 px-0.5">
                    <div className="min-w-0 space-y-1">
                      <p className="text-xs text-muted font-mono tabular-nums">
                        <span className="text-accent">{getCategoryLabel(item.category)}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{item.formatLabel}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{item.releaseDate}</span>
                      </p>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-ink tracking-tight leading-snug">
                        <button
                          type="button"
                          onClick={() => setActiveItem(item)}
                          className="text-left hover:text-accent transition-colors cursor-pointer"
                        >
                          {item.title}
                        </button>
                      </h3>
                      <p className="text-sm text-muted line-clamp-2">{item.summary}</p>
                    </div>
                    {item.isCustom && (
                      <button
                        type="button"
                        onClick={() => onDeleteMedia(item.id)}
                        aria-label={`Delete '${item.title}'`}
                        className="inline-flex items-center justify-center h-9 w-9 rounded-lg text-muted hover:text-ink hover:bg-surface-elevated shrink-0 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Vertical 9:16 Short Videos & FB Reels Shelf */}
        {shortItems.length > 0 && (
          <div className="space-y-5 pt-2">
            <div className="flex items-baseline justify-between gap-4 border-t border-line pt-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-ink tracking-tight">
                  Short FB Videos & Vertical Reels
                </h3>
                <p className="text-sm text-muted">
                  9:16 vertical cuts formatted for Facebook Reels, YouTube Shorts, and social ads.
                </p>
              </div>
              <span className="font-mono text-xs tabular-nums text-muted whitespace-nowrap">
                {shortItems.length} clips
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {shortItems.map((item) => (
                <article
                  key={item.id}
                  data-testid="vault-item"
                  className="group flex flex-col gap-3"
                >
                  <button
                    type="button"
                    onClick={() => setActiveItem(item)}
                    aria-label={`Play short video ${item.title}`}
                    className="relative w-full aspect-[9/14] max-h-[500px] overflow-hidden rounded-2xl border border-line bg-surface text-left cursor-pointer"
                  >
                    <SafeImage
                      src={item.coverImage}
                      alt={item.title}
                      fallbackLabel={item.title}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-mono text-xs tabular-nums text-white/80">
                          {item.formatLabel} · {item.duration}
                        </p>
                        <p className="font-display text-xl font-bold text-white tracking-tight truncate">
                          {item.title}
                        </p>
                      </div>
                      <span className="inline-flex items-center justify-center h-11 w-11 rounded-full bg-accent text-accent-ink shrink-0 transition-transform duration-200 group-hover:scale-105">
                        <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                  <div className="flex items-start justify-between gap-2 px-0.5">
                    <p className="text-sm text-muted line-clamp-2">{item.summary}</p>
                    {item.isCustom && (
                      <button
                        type="button"
                        onClick={() => onDeleteMedia(item.id)}
                        aria-label={`Delete '${item.title}'`}
                        className="inline-flex items-center justify-center h-9 w-9 rounded-lg text-muted hover:text-ink hover:bg-surface-elevated shrink-0 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Player Modal */}
      {activeItem && activeParsed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="w-full max-w-4xl rounded-2xl border border-line bg-canvas text-ink overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-line">
              <div className="min-w-0">
                <p className="font-mono text-xs text-accent tabular-nums">
                  {getPlatformLabel(activeParsed.platform)} · {activeItem.formatLabel} · {activeItem.duration}
                </p>
                <h3 id="lightbox-title" className="font-display text-lg sm:text-xl font-bold truncate">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close media player"
                onClick={() => setActiveItem(null)}
                className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-line text-ink hover:bg-surface shrink-0 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-black flex items-center justify-center">
              {activeParsed.platform === 'direct-video' && activeParsed.embedUrl ? (
                <video
                  src={activeParsed.embedUrl}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[70vh]"
                />
              ) : activeParsed.embedUrl && activeParsed.platform === 'spotify' ? (
                <div className="w-full p-6 bg-surface">
                  <iframe
                    title={activeItem.title}
                    src={activeParsed.embedUrl}
                    className="w-full h-[352px] rounded-xl border-0"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                  />
                </div>
              ) : activeParsed.embedUrl && activeParsed.aspect === '9:16' ? (
                <div className="py-4 px-4 flex justify-center w-full">
                  <iframe
                    title={activeItem.title}
                    src={activeParsed.embedUrl}
                    className="w-full max-w-[360px] aspect-[9/16] max-h-[68vh] rounded-xl border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : activeParsed.embedUrl ? (
                <iframe
                  title={activeItem.title}
                  src={activeParsed.embedUrl}
                  className="w-full aspect-video max-h-[68vh] border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="relative w-full aspect-video max-h-[56vh] overflow-hidden">
                  <SafeImage
                    src={activeItem.coverImage}
                    alt={activeItem.title}
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-black/55 flex flex-col items-center justify-center p-6 text-center gap-3">
                    <p className="font-display text-xl sm:text-2xl font-bold text-white max-w-md">
                      Ready for your specific video or track URL
                    </p>
                    <p className="text-sm text-white/80 max-w-md">
                      Open Studio Manager and add a direct YouTube video link, YouTube Short,
                      Spotify track URL, Facebook Reel, or MP4 file to embed playback right here.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-line">
              <p className="text-sm text-muted max-w-xl">{activeItem.summary}</p>
              <div className="flex items-center gap-3 shrink-0">
                {sanitizeExternalUrl(activeItem.url) && !activeItem.uploadedVideoUrl && (
                  <a
                    href={sanitizeExternalUrl(activeItem.url) ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-accent text-accent-ink text-sm font-semibold whitespace-nowrap"
                  >
                    Open Source
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </RevealSection>
  );
}
