import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Check,
  Download,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { COVER_CHOICES, STUDIO_PHOTOS, STUDIO_THEMES } from '../data/seedData';
import type {
  MediaCategory,
  MediaDraft,
  MediaItem,
  SocialLinks,
  StudioInquiry,
  StudioState,
  StudioThemeId,
} from '../types/studio';
import {
  getCategoryLabel,
  getPlatformLabel,
  parseImportedState,
  parseMediaUrl,
  sanitizeExternalUrl,
  validateMediaDraft,
} from '../utils/studioLogic';

export type ManagerTab = 'add' | 'links' | 'inbox';

interface StudioManagerDrawerProps {
  open: boolean;
  initialTab: ManagerTab;
  state: StudioState;
  onClose: () => void;
  onAddMedia: (item: MediaItem) => void;
  onDeleteMedia: (id: string) => void;
  onUpdateLinks: (links: SocialLinks) => void;
  onChangeTheme: (theme: StudioThemeId) => void;
  onDeleteInquiry: (id: string) => void;
  onImportState: (next: StudioState) => void;
  onResetDefaults: () => void;
}

const SWATCH_CLASSES: Record<StudioThemeId, [string, string, string]> = {
  'studio-amber': ['bg-[#0b0a09]', 'bg-[#1f1b18]', 'bg-[#f27d24]'],
  'editorial-ivory': ['bg-[#f5f3ef]', 'bg-[#ffffff]', 'bg-[#c9580c]'],
  'crimson-stage': ['bg-[#0d090a]', 'bg-[#24191c]', 'bg-[#e5484d]'],
  'midnight-cobalt': ['bg-[#080b10]', 'bg-[#182130]', 'bg-[#3b82f6]'],
};

const EMPTY_DRAFT: MediaDraft = {
  title: '',
  category: 'youtube',
  url: '',
  formatLabel: '',
  summary: '',
  duration: '',
  coverImage: STUDIO_PHOTOS.heroEnergy,
  uploadedVideoUrl: undefined,
};

export function StudioManagerDrawer({
  open,
  initialTab,
  state,
  onClose,
  onAddMedia,
  onDeleteMedia,
  onUpdateLinks,
  onChangeTheme,
  onDeleteInquiry,
  onImportState,
  onResetDefaults,
}: StudioManagerDrawerProps) {
  const [tab, setTab] = useState<ManagerTab>(initialTab);
  const [draft, setDraft] = useState<MediaDraft>(EMPTY_DRAFT);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [uploadedName, setUploadedName] = useState<string>('');
  const [linksForm, setLinksForm] = useState<SocialLinks>(state.links);
  const [linksSaved, setLinksSaved] = useState(false);
  const [importError, setImportError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setLinksForm(state.links);
      setLinksSaved(false);
      setImportError('');
      setConfirmReset(false);
    }
  }, [open, initialTab, state.links]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const parsedPreview = draft.url.trim() ? parseMediaUrl(draft.url) : null;

  const handleVideoUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setDraft((prev) => ({
      ...prev,
      uploadedVideoUrl: objectUrl,
      category: 'short-video',
      title: prev.title || file.name.replace(/\.[^/.]+$/, ''),
      formatLabel: prev.formatLabel || 'Uploaded Video',
    }));
    setUploadedName(file.name);
    setErrors((prev) => {
      const next = { ...prev };
      delete next.url;
      return next;
    });
  };

  const handleSubmitMedia = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateMediaDraft(draft);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const safeUrl = draft.uploadedVideoUrl
      ? 'https://www.youtube.com'
      : sanitizeExternalUrl(draft.url) ?? draft.url.trim();

    const newItem: MediaItem = {
      id: `media-custom-${Date.now()}`,
      title: draft.title.trim(),
      category: draft.category,
      formatLabel:
        draft.formatLabel.trim() ||
        (draft.category === 'short-video'
          ? 'Short Reel · 9:16'
          : getCategoryLabel(draft.category)),
      url: safeUrl,
      coverImage: draft.coverImage || STUDIO_PHOTOS.heroEnergy,
      releaseDate: new Date().toISOString().slice(0, 10),
      duration: draft.duration.trim() || '00:00',
      summary:
        draft.summary.trim() ||
        `Added to Alex Shreesh Music Studio ${getCategoryLabel(draft.category)} catalog.`,
      isCustom: true,
      uploadedVideoUrl: draft.uploadedVideoUrl,
    };

    onAddMedia(newItem);
    setDraft(EMPTY_DRAFT);
    setUploadedName('');
    setErrors({});
    onClose();
  };

  const handleSaveLinks = (event: FormEvent) => {
    event.preventDefault();
    onUpdateLinks({
      youtube: linksForm.youtube.trim(),
      spotify: linksForm.spotify.trim(),
      facebook: linksForm.facebook.trim(),
      instagram: linksForm.instagram.trim(),
      website: linksForm.website.trim() || 'WWW.ALEX',
      email: linksForm.email.trim() || 'alexshreesh68@gmail.com',
    });
    setLinksSaved(true);
    window.setTimeout(() => setLinksSaved(false), 2400);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'alex-shreesh-studio-backup.json';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseImportedState(text);
      if (!parsed) {
        setImportError('That file is not a valid studio backup JSON.');
        return;
      }
      setImportError('');
      onImportState(parsed);
    } catch {
      setImportError('Could not read the selected file.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="manager-title"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl h-full bg-canvas text-ink border-l border-line flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-line flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="font-mono text-xs text-accent">AKA ALEX · Local Control</p>
            <h2 id="manager-title" className="font-display text-xl font-extrabold tracking-tight">
              Studio Manager
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close Studio Manager"
            onClick={onClose}
            className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-line hover:bg-surface cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Tabs */}
        <div
          role="tablist"
          aria-label="Studio Manager sections"
          className="px-6 pt-4 pb-3 border-b border-line flex items-center gap-1 shrink-0"
        >
          {(
            [
              { id: 'add', label: 'Add Media' },
              { id: 'links', label: 'Links & Theme' },
              { id: 'inbox', label: `Inbox (${state.inquiries.length})` },
            ] as { id: ManagerTab; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`h-9 px-3.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                tab === item.id
                  ? 'bg-accent text-accent-ink font-semibold'
                  : 'text-muted hover:text-ink hover:bg-surface'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          {tab === 'add' && (
            <>
              <form onSubmit={handleSubmitMedia} noValidate className="space-y-5">
                <div className="space-y-1.5">
                  <label htmlFor="media-title" className="block text-sm font-medium text-ink">
                    Title
                  </label>
                  <input
                    id="media-title"
                    type="text"
                    value={draft.title}
                    onChange={(e) => {
                      setDraft((prev) => ({ ...prev, title: e.target.value }));
                      if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
                    }}
                    placeholder="e.g. Kathmandu Nights (Official Video)"
                    className="w-full h-11 px-3.5 rounded-xl bg-surface border border-line text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                  />
                  {errors.title && (
                    <p role="alert" className="text-xs text-accent font-medium">
                      {errors.title}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="media-category" className="block text-sm font-medium text-ink">
                      Category
                    </label>
                    <select
                      id="media-category"
                      value={draft.category}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          category: e.target.value as MediaCategory,
                        }))
                      }
                      className="w-full h-11 px-3.5 rounded-xl bg-surface border border-line text-sm text-ink focus:border-accent focus:outline-none"
                    >
                      <option value="youtube">YouTube</option>
                      <option value="spotify">Spotify</option>
                      <option value="short-video">Short Video (FB / Shorts)</option>
                      <option value="vfx-ads">VFX & Ad Design</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="media-duration" className="block text-sm font-medium text-ink">
                      Duration
                    </label>
                    <input
                      id="media-duration"
                      type="text"
                      value={draft.duration}
                      onChange={(e) => setDraft((prev) => ({ ...prev, duration: e.target.value }))}
                      placeholder="e.g. 03:24 or 00:30"
                      className="w-full h-11 px-3.5 rounded-xl bg-surface border border-line text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="media-url" className="block text-sm font-medium text-ink">
                    YouTube, Spotify, FB Reel, or MP4 Link
                  </label>
                  <input
                    id="media-url"
                    type="url"
                    value={draft.url}
                    onChange={(e) => {
                      const nextUrl = e.target.value;
                      const parsed = parseMediaUrl(nextUrl);
                      setDraft((prev) => ({
                        ...prev,
                        url: nextUrl,
                        category:
                          parsed.platform === 'spotify'
                            ? 'spotify'
                            : parsed.platform === 'youtube-short' || parsed.platform === 'facebook'
                              ? 'short-video'
                              : parsed.platform === 'youtube' && prev.category !== 'vfx-ads'
                                ? 'youtube'
                                : prev.category,
                      }));
                      if (errors.url) setErrors((prev) => ({ ...prev, url: '' }));
                    }}
                    placeholder="https://youtu.be/... or https://open.spotify.com/track/..."
                    className="w-full h-11 px-3.5 rounded-xl bg-surface border border-line text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                  />
                  {parsedPreview && parsedPreview.valid && (
                    <p className="text-xs text-muted">
                      Detected:{' '}
                      <span className="text-ink font-medium">
                        {getPlatformLabel(parsedPreview.platform)}
                      </span>
                      {parsedPreview.embedUrl ? ' · Embeds directly in player' : ' · Opens in new tab'}
                    </p>
                  )}
                  {errors.url && (
                    <p role="alert" className="text-xs text-accent font-medium">
                      {errors.url}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="media-video-file" className="block text-sm font-medium text-ink">
                    Or preview a local short video file
                  </label>
                  <label
                    htmlFor="media-video-file"
                    className="flex items-center justify-between gap-3 h-11 px-4 rounded-xl border border-dashed border-line bg-surface text-sm text-muted hover:text-ink hover:border-accent cursor-pointer transition-colors"
                  >
                    <span className="truncate">
                      {uploadedName || 'Choose MP4 / WebM clip (session preview)'}
                    </span>
                    <Upload className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
                  </label>
                  <input
                    id="media-video-file"
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime"
                    onChange={handleVideoUpload}
                    className="sr-only"
                  />
                </div>

                <div className="space-y-2">
                  <span className="block text-sm font-medium text-ink">Cover Photo</span>
                  <div className="grid grid-cols-3 gap-2">
                    {COVER_CHOICES.map((choice) => {
                      const active = draft.coverImage === choice.src;
                      return (
                        <button
                          key={choice.src}
                          type="button"
                          onClick={() => setDraft((prev) => ({ ...prev, coverImage: choice.src }))}
                          className={`relative rounded-xl overflow-hidden aspect-[4/3] border text-left cursor-pointer ${
                            active ? 'border-accent ring-2 ring-accent/40' : 'border-line'
                          }`}
                        >
                          <img
                            src={choice.src}
                            alt={choice.label}
                            className="h-full w-full object-cover object-top"
                          />
                          <span className="absolute inset-x-0 bottom-0 bg-black/70 px-2 py-1 text-[11px] text-white truncate">
                            {choice.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="media-summary" className="block text-sm font-medium text-ink">
                    Short Note
                  </label>
                  <textarea
                    id="media-summary"
                    rows={2}
                    value={draft.summary}
                    onChange={(e) => setDraft((prev) => ({ ...prev, summary: e.target.value }))}
                    placeholder="Release notes, VFX credits, or campaign context"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-line text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-11 rounded-xl bg-accent text-accent-ink text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Add to Studio Vault
                </button>
              </form>

              <div className="pt-6 border-t border-line space-y-3">
                <h3 className="font-display text-base font-bold text-ink">
                  Current Vault Items ({state.media.length})
                </h3>
                <ul className="divide-y divide-line border-y border-line">
                  {state.media.map((item) => (
                    <li key={item.id} className="py-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-ink truncate">{item.title}</p>
                        <p className="text-xs text-muted font-mono">
                          {getCategoryLabel(item.category)} · {item.releaseDate}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove '${item.title}'`}
                        onClick={() => onDeleteMedia(item.id)}
                        className="inline-flex items-center justify-center h-9 w-9 rounded-lg text-muted hover:text-ink hover:bg-surface cursor-pointer shrink-0"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {tab === 'links' && (
            <>
              {/* Theme Switcher */}
              <div className="space-y-3">
                <div>
                  <h3 className="font-display text-base font-bold text-ink">Color Palette</h3>
                  <p className="text-xs text-muted">
                    Default matches your warm amber studio photos. Switch anytime to match your
                    presentation deck.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {STUDIO_THEMES.map((themeItem) => {
                    const selected = state.theme === themeItem.id;
                    const swatches = SWATCH_CLASSES[themeItem.id];
                    return (
                      <button
                        key={themeItem.id}
                        type="button"
                        onClick={() => onChangeTheme(themeItem.id)}
                        aria-pressed={selected}
                        className={`p-4 rounded-xl border text-left transition-colors cursor-pointer space-y-2.5 ${
                          selected
                            ? 'border-accent bg-accent-soft'
                            : 'border-line bg-surface hover:bg-surface-elevated'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className={`h-4 w-4 rounded-full border border-line ${swatches[0]}`} />
                            <span className={`h-4 w-4 rounded-full border border-line ${swatches[1]}`} />
                            <span className={`h-4 w-4 rounded-full ${swatches[2]}`} />
                          </div>
                          {selected && <Check className="h-4 w-4 text-accent" aria-hidden="true" />}
                        </div>
                        <div>
                          <p className="font-display text-sm font-bold text-ink">{themeItem.name}</p>
                          <p className="text-xs text-muted leading-snug">{themeItem.description}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Official Links Form */}
              <form onSubmit={handleSaveLinks} className="space-y-4 pt-6 border-t border-line">
                <h3 className="font-display text-base font-bold text-ink">Official Studio Links</h3>
                {(
                  [
                    { key: 'youtube', label: 'YouTube Channel URL', placeholder: 'https://youtube.com/@akaalex' },
                    { key: 'spotify', label: 'Spotify Artist URL', placeholder: 'https://open.spotify.com/artist/...' },
                    { key: 'facebook', label: 'Facebook Page / Reels URL', placeholder: 'https://facebook.com/...' },
                    { key: 'instagram', label: 'Instagram URL', placeholder: 'https://instagram.com/...' },
                    { key: 'website', label: 'Website Label', placeholder: 'WWW.ALEX' },
                    { key: 'email', label: 'Contact Email', placeholder: 'alexshreesh68@gmail.com' },
                  ] as { key: keyof SocialLinks; label: string; placeholder: string }[]
                ).map((field) => (
                  <div key={field.key} className="space-y-1">
                    <label
                      htmlFor={`link-${field.key}`}
                      className="block text-xs font-medium text-muted"
                    >
                      {field.label}
                    </label>
                    <input
                      id={`link-${field.key}`}
                      type={field.key === 'email' ? 'email' : 'text'}
                      value={linksForm[field.key]}
                      onChange={(e) =>
                        setLinksForm((prev) => ({ ...prev, [field.key]: e.target.value }))
                      }
                      placeholder={field.placeholder}
                      className="w-full h-10 px-3.5 rounded-xl bg-surface border border-line text-sm text-ink focus:border-accent focus:outline-none"
                    />
                  </div>
                ))}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-accent text-accent-ink text-sm font-semibold hover:opacity-90 cursor-pointer"
                >
                  {linksSaved ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Links Saved
                    </>
                  ) : (
                    'Save Links'
                  )}
                </button>
              </form>

              {/* Backup / Restore / Reset */}
              <div className="space-y-3 pt-6 border-t border-line">
                <h3 className="font-display text-base font-bold text-ink">Backup & Reset</h3>
                <p className="text-xs text-muted">
                  Your added links, theme, and inbox messages are saved automatically in this
                  browser. Export a JSON copy anytime to transfer them to another device.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-xl border border-line bg-surface text-xs font-medium text-ink hover:border-accent cursor-pointer"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Export Backup
                  </button>
                  <label className="inline-flex items-center gap-2 h-10 px-4 rounded-xl border border-line bg-surface text-xs font-medium text-ink hover:border-accent cursor-pointer">
                    <Upload className="h-4 w-4" aria-hidden="true" />
                    Import Backup
                    <input
                      type="file"
                      accept="application/json"
                      onChange={handleImportJson}
                      className="sr-only"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      if (!confirmReset) {
                        setConfirmReset(true);
                        return;
                      }
                      onResetDefaults();
                      setConfirmReset(false);
                    }}
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-xl border border-line bg-surface text-xs font-medium text-muted hover:text-ink cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    {confirmReset ? 'Click again to confirm reset' : 'Reset Defaults'}
                  </button>
                </div>
                {importError && (
                  <p role="alert" className="text-xs text-accent font-medium">
                    {importError}
                  </p>
                )}
              </div>
            </>
          )}

          {tab === 'inbox' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-base font-bold text-ink">
                  Bookings & Feedback ({state.inquiries.length})
                </h3>
                <p className="text-xs text-muted">
                  Messages submitted through the studio contact form are stored locally here.
                </p>
              </div>
              {state.inquiries.length === 0 ? (
                <div className="rounded-xl border border-line bg-surface p-8 text-center">
                  <p className="text-sm text-muted">No inquiries received yet.</p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {state.inquiries.map((inq: StudioInquiry) => (
                    <li
                      key={inq.id}
                      className="rounded-xl border border-line bg-surface p-4 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-display text-sm font-bold text-ink truncate">
                            {inq.name}
                          </p>
                          <p className="text-xs text-muted font-mono truncate">
                            {inq.email} · {inq.topic} · {inq.createdAt}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Delete message from ${inq.name}`}
                          onClick={() => onDeleteInquiry(inq.id)}
                          className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-muted hover:text-ink hover:bg-surface-elevated cursor-pointer shrink-0"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-sm text-ink/90 leading-relaxed">{inq.message}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
