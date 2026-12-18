import type {
  DeckSlide,
  InquiryDraft,
  MediaCategory,
  MediaDraft,
  MediaFilter,
  MediaItem,
  ParsedMedia,
  SocialLinks,
  StudioState,
  StudioThemeId,
} from '../types/studio';
import {
  CREW_MEMBERS,
  INITIAL_LINKS,
  INITIAL_MEDIA,
  STUDIO_PHOTOS,
  STUDIO_THEMES,
} from '../data/seedData';

export const STORAGE_KEY = 'alex_shreesh_music_studio_v1';

const VALID_THEMES = new Set<StudioThemeId>(STUDIO_THEMES.map((t) => t.id));
const VALID_CATEGORIES = new Set<MediaCategory>([
  'youtube',
  'spotify',
  'short-video',
  'vfx-ads',
]);

export function sanitizeExternalUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : trimmed.startsWith('www.')
      ? `https://${trimmed}`
      : trimmed;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function isValidYouTubeId(id: string): boolean {
  return /^[a-zA-Z0-9_-]{11}$/.test(id);
}

export function parseMediaUrl(rawUrl: string): ParsedMedia {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return {
      valid: false,
      platform: 'external',
      originalUrl: '',
      embedUrl: null,
      aspect: '16:9',
      reason: 'Please paste a link or upload a video file.',
    };
  }

  if (trimmed.startsWith('blob:') || trimmed.startsWith('data:video/')) {
    return {
      valid: true,
      platform: 'direct-video',
      originalUrl: trimmed,
      embedUrl: trimmed,
      aspect: '9:16',
    };
  }

  const safeUrl = sanitizeExternalUrl(trimmed);
  if (!safeUrl) {
    return {
      valid: false,
      platform: 'external',
      originalUrl: trimmed,
      embedUrl: null,
      aspect: '16:9',
      reason: 'Enter a valid http:// or https:// URL.',
    };
  }

  const url = new URL(safeUrl);
  const host = url.hostname.toLowerCase().replace(/^www\./, '');
  const pathParts = url.pathname.split('/').filter(Boolean);

  // YouTube
  if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com') {
    const watchId = url.searchParams.get('v');
    if (watchId && isValidYouTubeId(watchId)) {
      return {
        valid: true,
        platform: 'youtube',
        originalUrl: safeUrl,
        embedUrl: `https://www.youtube.com/embed/${watchId}?rel=0`,
        aspect: '16:9',
      };
    }

    if (pathParts[0] === 'shorts' && pathParts[1] && isValidYouTubeId(pathParts[1])) {
      return {
        valid: true,
        platform: 'youtube-short',
        originalUrl: safeUrl,
        embedUrl: `https://www.youtube.com/embed/${pathParts[1]}?rel=0`,
        aspect: '9:16',
      };
    }

    if (pathParts[0] === 'embed' && pathParts[1] && isValidYouTubeId(pathParts[1])) {
      return {
        valid: true,
        platform: 'youtube',
        originalUrl: safeUrl,
        embedUrl: `https://www.youtube.com/embed/${pathParts[1]}?rel=0`,
        aspect: '16:9',
      };
    }

    return {
      valid: true,
      platform: 'youtube',
      originalUrl: safeUrl,
      embedUrl: null,
      aspect: '16:9',
    };
  }

  if (host === 'youtu.be' && pathParts[0] && isValidYouTubeId(pathParts[0])) {
    return {
      valid: true,
      platform: 'youtube',
      originalUrl: safeUrl,
      embedUrl: `https://www.youtube.com/embed/${pathParts[0]}?rel=0`,
      aspect: '16:9',
    };
  }

  // Spotify
  if (host === 'open.spotify.com') {
    const cleanParts = pathParts[0]?.startsWith('intl-') ? pathParts.slice(1) : pathParts;
    const isAlreadyEmbed = cleanParts[0] === 'embed';
    const offset = isAlreadyEmbed ? 1 : 0;
    const kind = cleanParts[offset];
    const spotifyId = cleanParts[offset + 1];
    const allowedKinds = new Set(['track', 'album', 'playlist', 'artist', 'episode']);
    if (kind && spotifyId && allowedKinds.has(kind) && /^[a-zA-Z0-9]+$/.test(spotifyId)) {
      return {
        valid: true,
        platform: 'spotify',
        originalUrl: safeUrl,
        embedUrl: `https://open.spotify.com/embed/${kind}/${spotifyId}?utm_source=generator&theme=0`,
        aspect: 'compact',
      };
    }

    return {
      valid: true,
      platform: 'spotify',
      originalUrl: safeUrl,
      embedUrl: null,
      aspect: 'compact',
    };
  }

  // Facebook Reels / Videos
  if (host === 'facebook.com' || host === 'm.facebook.com' || host === 'fb.watch') {
    const isSpecificReel =
      host === 'fb.watch' ||
      url.pathname.includes('/reel/') ||
      url.pathname.includes('/videos/') ||
      url.pathname.includes('/watch');
    return {
      valid: true,
      platform: 'facebook',
      originalUrl: safeUrl,
      embedUrl: isSpecificReel
        ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(safeUrl)}&show_text=false`
        : null,
      aspect: url.pathname.includes('/reel/') ? '9:16' : '16:9',
    };
  }

  // Direct video files
  if (/\.(mp4|webm|ogg|mov)$/i.test(url.pathname)) {
    return {
      valid: true,
      platform: 'direct-video',
      originalUrl: safeUrl,
      embedUrl: safeUrl,
      aspect: '16:9',
    };
  }

  return {
    valid: true,
    platform: 'external',
    originalUrl: safeUrl,
    embedUrl: null,
    aspect: '16:9',
  };
}

export function getPlatformLabel(platform: ParsedMedia['platform']): string {
  switch (platform) {
    case 'youtube':
      return 'YouTube';
    case 'youtube-short':
      return 'YouTube Short';
    case 'spotify':
      return 'Spotify';
    case 'facebook':
      return 'Facebook Video';
    case 'direct-video':
      return 'Direct Video';
    default:
      return 'External Link';
  }
}

export function getCategoryLabel(category: MediaCategory): string {
  switch (category) {
    case 'youtube':
      return 'YouTube';
    case 'spotify':
      return 'Spotify';
    case 'short-video':
      return 'Short Video';
    case 'vfx-ads':
      return 'VFX & Ads';
  }
}

export function filterMediaItems(items: MediaItem[], filter: MediaFilter): MediaItem[] {
  if (filter === 'all') return items;
  return items.filter((item) => item.category === filter);
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateMediaDraft(draft: MediaDraft): ValidationResult {
  const errors: Record<string, string> = {};
  if (draft.title.trim().length < 2) {
    errors.title = 'Enter a title of at least 2 characters.';
  }

  const hasUploadedVideo = Boolean(draft.uploadedVideoUrl?.trim());
  if (!hasUploadedVideo) {
    const parsed = parseMediaUrl(draft.url);
    if (!parsed.valid) {
      errors.url = parsed.reason ?? 'Enter a valid URL.';
    }
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateInquiry(draft: InquiryDraft): ValidationResult {
  const errors: Record<string, string> = {};
  if (draft.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  const emailTrimmed = draft.email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (draft.message.trim().length < 8) {
    errors.message = 'Please share a short message (at least 8 characters).';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function createDefaultState(): StudioState {
  return {
    theme: 'studio-amber',
    media: INITIAL_MEDIA,
    links: INITIAL_LINKS,
    inquiries: [],
    autoPlayEnabled: true,
  };
}

export function parseImportedState(rawJson: string): StudioState | null {
  try {
    const parsed = JSON.parse(rawJson) as Partial<StudioState>;
    if (!parsed || typeof parsed !== 'object') return null;

    const defaults = createDefaultState();
    const theme: StudioThemeId =
      parsed.theme && VALID_THEMES.has(parsed.theme) ? parsed.theme : defaults.theme;

    const media: MediaItem[] = Array.isArray(parsed.media)
      ? parsed.media.filter(
          (item): item is MediaItem =>
            Boolean(item) &&
            typeof item.id === 'string' &&
            typeof item.title === 'string' &&
            typeof item.url === 'string' &&
            VALID_CATEGORIES.has(item.category),
        )
      : defaults.media;

    const links: SocialLinks =
      parsed.links && typeof parsed.links === 'object'
        ? {
            youtube: typeof parsed.links.youtube === 'string' ? parsed.links.youtube : defaults.links.youtube,
            spotify: typeof parsed.links.spotify === 'string' ? parsed.links.spotify : defaults.links.spotify,
            facebook: typeof parsed.links.facebook === 'string' ? parsed.links.facebook : defaults.links.facebook,
            instagram: typeof parsed.links.instagram === 'string' ? parsed.links.instagram : defaults.links.instagram,
            website: typeof parsed.links.website === 'string' ? parsed.links.website : defaults.links.website,
            email: typeof parsed.links.email === 'string' ? parsed.links.email : defaults.links.email,
          }
        : defaults.links;

    const inquiries = Array.isArray(parsed.inquiries)
      ? parsed.inquiries.filter(
          (inq) =>
            Boolean(inq) &&
            typeof inq.id === 'string' &&
            typeof inq.name === 'string' &&
            typeof inq.email === 'string' &&
            typeof inq.message === 'string',
        )
      : defaults.inquiries;

    return {
      theme,
      media: media.length > 0 ? media : defaults.media,
      links,
      inquiries,
      autoPlayEnabled:
        typeof parsed.autoPlayEnabled === 'boolean'
          ? parsed.autoPlayEnabled
          : defaults.autoPlayEnabled,
    };
  } catch {
    return null;
  }
}

export function loadStudioState(): StudioState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    return parseImportedState(raw) ?? createDefaultState();
  } catch {
    return createDefaultState();
  }
}

export function saveStudioState(state: StudioState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function buildDeckSlides(mediaCount: number, links: SocialLinks): DeckSlide[] {
  const promoted = CREW_MEMBERS.filter((m) => Boolean(m.promotedDate));
  return [
    {
      id: 'slide-cover',
      number: '01',
      kicker: `${links.website || 'WWW.ALEX'} · AKA ALEX MUSIC`,
      headline: 'Alex Shreesh Music Studio',
      smallLead: 'Official Animated Studio Presentation',
      body: 'Sound, VFX, short-form Facebook video, and ad design crafted under one roof with kinetic energy and warm studio precision.',
      image: STUDIO_PHOTOS.heroEnergy,
      imageAlt: 'Alex Shreesh in the amber-lit recording studio',
      imagePosition: 'object-top',
      highlights: [
        { label: 'Identity', value: 'AKA ALEX' },
        { label: 'Vault Items', value: String(mediaCount).padStart(2, '0') },
        { label: 'Contact', value: links.email },
      ],
    },
    {
      id: 'slide-index',
      number: '02',
      kicker: 'Summary of Contents · AKA ALEX',
      headline: 'Six Pillars, One Automated Studio',
      smallLead: 'Music · VFX · Short Video · Ad Design',
      body: 'Every release moves smoothly from vocal booth recording to animated typography, vertical Facebook Reels, and full promotional ad suites.',
      image: STUDIO_PHOTOS.studioAmberSmile,
      imageAlt: 'Alex Shreesh smiling in front of studio rack gear',
      imagePosition: 'object-top',
      highlights: [
        { label: '01 – 02', value: 'Music & VFX' },
        { label: '03 – 04', value: 'Reels & Ads' },
        { label: '05 – 06', value: 'Crew & Roadmap' },
      ],
    },
    {
      id: 'slide-founder',
      number: '03',
      kicker: 'Welcome to the Studio · Founder',
      headline: 'Alex Shreesh',
      smallLead: 'Artist, Producer & Creative Director',
      body: 'Driving the vocal direction, beat selection, and visual language of AKA ALEX Music from raw studio takes to finished cross-platform releases.',
      image: STUDIO_PHOTOS.editorialWhite,
      imageAlt: 'Alex Shreesh editorial portrait against a clean off-white studio backdrop',
      imagePosition: 'object-top',
      tone: 'paper',
      highlights: [
        { label: 'Alias', value: 'AKA ALEX' },
        { label: 'Role', value: 'Executive Producer' },
        { label: 'Base', value: 'AKA ALEX Studio' },
      ],
    },
    {
      id: 'slide-promotions',
      number: '04',
      kicker: '02/04/2025 · Congratulations on Your Promotions',
      headline: promoted.map((p) => p.name).join(' & '),
      smallLead: 'Stepping into expanded leadership across VFX and short-form video',
      body: 'Celebrating MiyaBrinsh leading VFX and ad design and Jacksion leading production workflow and short-form Facebook video delivery.',
      image: STUDIO_PHOTOS.studioCrimsonSmile,
      imageAlt: 'Studio portrait illuminated by warm amber and crimson acoustic lights',
      imagePosition: 'object-top',
      highlights: [
        { label: 'MiyaBrinsh', value: 'VFX & Ad Design' },
        { label: 'Jacksion', value: 'Audio & FB Video' },
        { label: 'Date', value: '02/04/2025' },
      ],
    },
    {
      id: 'slide-vault',
      number: '05',
      kicker: 'YouTube · Spotify · Short Video Vault',
      headline: 'Stream, Watch, and Expand Anytime',
      smallLead: 'Paste links once — embed automatically',
      body: 'Add official YouTube videos, YouTube Shorts, Spotify tracks, Facebook Reels, and direct MP4 clips straight through Studio Manager as new work drops.',
      image: STUDIO_PHOTOS.vocalShades,
      imageAlt: 'Alex Shreesh wearing amber sunglasses in the vocal booth',
      imagePosition: 'object-top',
      highlights: [
        { label: 'Streaming', value: 'YouTube & Spotify' },
        { label: 'Vertical', value: '9:16 FB Reels' },
        { label: 'Updates', value: 'Built-in Manager' },
      ],
    },
    {
      id: 'slide-projects',
      number: '06',
      kicker: 'Current & Upcoming Projects',
      headline: 'Built for Releases and Brand Campaigns',
      smallLead: 'Flagship Singles · Weekly Reels · Commercial Ads',
      body: 'Three active tracks keep the studio moving: the AKA ALEX flagship single, the repeatable Short FB Video Engine, and the Commercial Ad Design Suite.',
      image: STUDIO_PHOTOS.vocalPassionate,
      imageAlt: 'Alex Shreesh recording vocals passionately inside the booth',
      imagePosition: 'object-top',
      highlights: [
        { label: 'Project 01', value: 'Flagship Release' },
        { label: 'Project 02', value: 'Short FB Engine' },
        { label: 'Project 03', value: 'Ad Design Suite' },
      ],
    },
    {
      id: 'slide-roadmap',
      number: '07',
      kicker: 'Implementation Plan · Jan to Aug',
      headline: 'Three Phases from Booth to Launch',
      smallLead: 'Structured milestones with clear ownership',
      body: 'Phase 01 aligns identity and crew promotions. Phase 02 tracks vocals, builds VFX, and cuts reels. Phase 03 launches on Spotify, YouTube, and ad channels.',
      image: STUDIO_PHOTOS.studioAmberSmile,
      imageAlt: 'Warm studio interior with monitors and rack gear',
      imagePosition: 'object-top',
      highlights: [
        { label: 'Phase 01', value: 'Jan – Mar' },
        { label: 'Phase 02', value: 'Mar – Jun' },
        { label: 'Phase 03', value: 'May – Aug' },
      ],
    },
    {
      id: 'slide-contact',
      number: '08',
      kicker: 'Thank You · We Value Your Input',
      headline: 'Let’s Build Your Next Drop',
      smallLead: 'Thoughts, questions, bookings, or feedback',
      body: 'Reach out directly for music production, VFX animation, short Facebook videos, or custom ad design campaigns with Alex Shreesh Music Studio.',
      image: STUDIO_PHOTOS.heroEnergy,
      imageAlt: 'Alex Shreesh in the recording studio',
      imagePosition: 'object-top',
      highlights: [
        { label: 'Email', value: links.email },
        { label: 'Website', value: links.website || 'WWW.ALEX' },
        { label: 'Studio', value: 'AKA ALEX MUSIC' },
      ],
    },
  ];
}
