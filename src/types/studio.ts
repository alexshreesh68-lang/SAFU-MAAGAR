export type MediaCategory = 'youtube' | 'spotify' | 'short-video' | 'vfx-ads';

export type MediaFilter = 'all' | MediaCategory;

export type MediaPlatform =
  | 'youtube'
  | 'youtube-short'
  | 'spotify'
  | 'facebook'
  | 'direct-video'
  | 'external';

export type StudioThemeId =
  | 'studio-amber'
  | 'editorial-ivory'
  | 'crimson-stage'
  | 'midnight-cobalt';

export interface ParsedMedia {
  valid: boolean;
  platform: MediaPlatform;
  originalUrl: string;
  embedUrl: string | null;
  aspect: '16:9' | '9:16' | 'compact';
  reason?: string;
}

export interface MediaItem {
  id: string;
  title: string;
  category: MediaCategory;
  formatLabel: string;
  url: string;
  coverImage: string;
  releaseDate: string;
  duration: string;
  summary: string;
  featured?: boolean;
  isCustom?: boolean;
  uploadedVideoUrl?: string;
}

export interface MediaDraft {
  title: string;
  category: MediaCategory;
  url: string;
  formatLabel: string;
  summary: string;
  duration: string;
  coverImage: string;
  uploadedVideoUrl?: string;
}

export interface CrewMember {
  id: string;
  name: string;
  role: string;
  discipline: string;
  monogram: string;
  photo?: string;
  promotedDate?: string;
  previousRole?: string;
  bio: string;
  responsibilities: string[];
}

export interface StudioProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  status: 'In Production' | 'Post & VFX' | 'Upcoming' | 'Released';
  client: string;
  lead: string;
  nextMilestone: string;
  deliveryDate: string;
  coverImage: string;
  summary: string;
  objective: string;
  deliverables: string[];
  linkedMediaId?: string;
}

export interface RoadmapTask {
  id: string;
  phase: 1 | 2 | 3;
  title: string;
  owner: string;
  dateRange: string;
  startCol: number;
  spanCols: number;
  status: 'Done' | 'Active' | 'Scheduled';
}

export interface RoadmapPhase {
  phase: 1 | 2 | 3;
  code: string;
  title: string;
  subtitle: string;
  window: string;
  summary: string;
}

export interface SocialLinks {
  youtube: string;
  spotify: string;
  facebook: string;
  instagram: string;
  website: string;
  email: string;
}

export interface StudioInquiry {
  id: string;
  name: string;
  email: string;
  topic: 'Music Production' | 'VFX & Animation' | 'Short FB Video' | 'Ad Design' | 'General Feedback';
  message: string;
  createdAt: string;
}

export interface InquiryDraft {
  name: string;
  email: string;
  topic: StudioInquiry['topic'];
  message: string;
}

export interface StudioState {
  theme: StudioThemeId;
  media: MediaItem[];
  links: SocialLinks;
  inquiries: StudioInquiry[];
  autoPlayEnabled: boolean;
}

export interface DeckSlide {
  id: string;
  number: string;
  kicker: string;
  headline: string;
  smallLead: string;
  body: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  highlights: { label: string; value: string }[];
  tone?: 'dark' | 'paper';
}
