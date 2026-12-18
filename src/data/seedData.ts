import type {
  CrewMember,
  MediaItem,
  RoadmapPhase,
  RoadmapTask,
  SocialLinks,
  StudioProject,
  StudioThemeId,
} from '../types/studio';

export const STUDIO_PHOTOS = {
  heroEnergy: '/assets/aistudio/Gemini_Generated_Image_rxkj5rxkj5rxkj5r_c5597ea8.jpg',
  vocalShades: '/assets/aistudio/i_Generated_Image_pkem53pkem53pkem_99c9668b.jpg',
  vocalPassionate: '/assets/aistudio/Gemini_Generated_Image_pkem53pkem53pkem_70eaa519.jpg',
  studioAmberSmile: '/assets/aistudio/Image_z1cc1uz1cc1uz1cc_da1dfb3b.jpg',
  studioCrimsonSmile: '/assets/aistudio/d_Image_rxkj5rxkj5rxkj5r_d4bfa1b1.jpg',
  editorialWhite: '/assets/aistudio/Gemini_Generated_Image_cq27zzcq27zzcq27_f16a26c4.jpg',
} as const;

export const COVER_CHOICES: { label: string; src: string }[] = [
  { label: 'Booth Energy', src: STUDIO_PHOTOS.heroEnergy },
  { label: 'Vocal Take', src: STUDIO_PHOTOS.vocalPassionate },
  { label: 'Shades Portrait', src: STUDIO_PHOTOS.vocalShades },
  { label: 'Amber Console', src: STUDIO_PHOTOS.studioAmberSmile },
  { label: 'Crimson Rack', src: STUDIO_PHOTOS.studioCrimsonSmile },
  { label: 'White Press', src: STUDIO_PHOTOS.editorialWhite },
];

export const HERO_REEL_SLIDES = [
  {
    src: STUDIO_PHOTOS.heroEnergy,
    alt: 'Alex Shreesh seated inside the warm amber-lit music studio with both hands raised',
    caption: 'Control Room Session',
    index: '01',
    objectPosition: 'object-top',
  },
  {
    src: STUDIO_PHOTOS.vocalShades,
    alt: 'Alex Shreesh wearing amber shield sunglasses recording vocals into a hanging condenser microphone',
    caption: 'Vocal Booth & Visual Cut',
    index: '02',
    objectPosition: 'object-top',
  },
  {
    src: STUDIO_PHOTOS.vocalPassionate,
    alt: 'Alex Shreesh performing an expressive vocal take inside the acoustic studio booth',
    caption: 'Live Tracking Take',
    index: '03',
    objectPosition: 'object-top',
  },
  {
    src: STUDIO_PHOTOS.studioAmberSmile,
    alt: 'Alex Shreesh smiling in front of analog rack gear and glowing amber acoustic panels',
    caption: 'Mix & Mastering Suite',
    index: '04',
    objectPosition: 'object-top',
  },
];

export const DISCIPLINE_ROTATION = [
  'Music Production',
  'VFX & Motion',
  'Short FB Video',
  'Ad Design',
];

export const DECK_INDEX = [
  {
    code: '01',
    title: 'Music & Vocal Production',
    detail: 'Tracking, beat arrangement, mixing, and mastering ready for YouTube and Spotify.',
    href: '#vault',
  },
  {
    code: '02',
    title: 'VFX & Animated Typography',
    detail: 'Bold big-and-small kinetic text, compositing, and motion visuals built for releases.',
    href: '#vault',
  },
  {
    code: '03',
    title: 'Short FB Video & Reels',
    detail: 'Fast vertical 9:16 cuts engineered for Facebook Reels, YouTube Shorts, and mobile promos.',
    href: '#vault',
  },
  {
    code: '04',
    title: 'Ad Design & Campaigns',
    detail: 'Launch posters, automated promo templates, and commercial ad creatives for future drops.',
    href: '#projects',
  },
  {
    code: '05',
    title: 'Crew & 2025 Promotions',
    detail: 'Meet Alex Shreesh, MiyaBrinsh, and Jacksion powering the studio pipeline.',
    href: '#crew',
  },
  {
    code: '06',
    title: 'Roadmap & Studio Booking',
    detail: 'Three-phase delivery plan from January to August plus direct session inquiries.',
    href: '#roadmap',
  },
];

export const INITIAL_LINKS: SocialLinks = {
  youtube: 'https://www.youtube.com',
  spotify: 'https://open.spotify.com',
  facebook: 'https://www.facebook.com',
  instagram: 'https://www.instagram.com',
  website: 'WWW.ALEX',
  email: 'alexshreesh68@gmail.com',
};

export const INITIAL_MEDIA: MediaItem[] = [
  {
    id: 'media-yt-session',
    title: 'AKA ALEX — Studio Session 01',
    category: 'youtube',
    formatLabel: 'Official Video',
    url: 'https://www.youtube.com',
    coverImage: STUDIO_PHOTOS.heroEnergy,
    releaseDate: '2025',
    duration: '03:42',
    summary:
      'Replace this slot or add a new link inside Studio Manager with your real YouTube video URL to play it directly inside the site lightbox.',
    featured: true,
  },
  {
    id: 'media-sp-single',
    title: 'Late Night Booth — Master Preview',
    category: 'spotify',
    formatLabel: 'Spotify Release',
    url: 'https://open.spotify.com',
    coverImage: STUDIO_PHOTOS.studioAmberSmile,
    releaseDate: '2025',
    duration: '02:58',
    summary:
      'Ready for your official Spotify track, album, or artist link. Paste any open.spotify.com URL in Studio Manager for an embedded player.',
    featured: true,
  },
  {
    id: 'media-short-vocal',
    title: 'Vocal Booth Raw Take',
    category: 'short-video',
    formatLabel: 'FB Reel · 9:16',
    url: 'https://www.facebook.com',
    coverImage: STUDIO_PHOTOS.vocalShades,
    releaseDate: '2025',
    duration: '00:28',
    summary:
      'Vertical short-form studio hook cut with kinetic lyrics for Facebook Reels and YouTube Shorts.',
  },
  {
    id: 'media-short-chorus',
    title: 'Chorus Energy Cut',
    category: 'short-video',
    formatLabel: 'YouTube Short · 9:16',
    url: 'https://www.youtube.com',
    coverImage: STUDIO_PHOTOS.vocalPassionate,
    releaseDate: '2025',
    duration: '00:34',
    summary:
      'High-contrast vocal booth clip built for automated teaser rollout before full single release.',
  },
  {
    id: 'media-short-drop',
    title: 'Studio Drop Teaser',
    category: 'short-video',
    formatLabel: 'Promo Reel · 9:16',
    url: 'https://www.facebook.com',
    coverImage: STUDIO_PHOTOS.studioCrimsonSmile,
    releaseDate: '2025',
    duration: '00:19',
    summary:
      'Short vertical campaign cut pairing warm studio amber lighting with rhythmic text transitions.',
  },
  {
    id: 'media-vfx-reel',
    title: 'VFX & Kinetic Type Package',
    category: 'vfx-ads',
    formatLabel: 'Ad Design & VFX',
    url: 'https://www.youtube.com',
    coverImage: STUDIO_PHOTOS.editorialWhite,
    releaseDate: '2025',
    duration: '01:15',
    summary:
      'Modular ad design kit combining clean press photography, animated small-and-big titles, and broadcast VFX transitions.',
  },
];

export const CREW_MEMBERS: CrewMember[] = [
  {
    id: 'crew-alex',
    name: 'Alex Shreesh',
    role: 'Founder, Artist & Executive Producer',
    discipline: 'AKA ALEX Music',
    monogram: 'AS',
    photo: STUDIO_PHOTOS.vocalPassionate,
    bio: 'Founder of Alex Shreesh Music Studio (AKA ALEX). Leads songwriting, vocal recording, creative direction, and the overall sonic and visual identity across every release and campaign.',
    responsibilities: [
      'Lead vocal recording, songwriting, and arrangement',
      'Creative direction across music videos, reels, and press art',
      'Executive oversight for studio collaborations and client sessions',
    ],
  },
  {
    id: 'crew-miya',
    name: 'MiyaBrinsh',
    role: 'Lead Visuals & VFX Coordinator',
    discipline: 'VFX & Ad Design',
    monogram: 'MB',
    promotedDate: '02/04/2025',
    previousRole: 'Visual Editor',
    bio: 'Recognized in the February 4, 2025 studio promotions for elevating motion direction, visual consistency, and campaign turnaround across AKA ALEX visual projects.',
    responsibilities: [
      'Motion graphics, VFX compositing, and animated typography',
      'Campaign ad design templates for upcoming drops',
      'Visual pacing and color consistency for short-form reels',
    ],
  },
  {
    id: 'crew-jacksion',
    name: 'Jacksion',
    role: 'Production & Short-Form Lead',
    discipline: 'Audio & FB Video',
    monogram: 'JK',
    promotedDate: '02/04/2025',
    previousRole: 'Assistant Producer',
    bio: 'Promoted on February 4, 2025 for stepping up across studio workflow automation, session support, and high-retention short video delivery for social releases.',
    responsibilities: [
      'Short FB video and YouTube Shorts edit pipeline',
      'Session tracking support and release asset organization',
      'Cross-platform upload scheduling for YouTube and Spotify',
    ],
  },
];

export const STUDIO_PROJECTS: StudioProject[] = [
  {
    id: 'proj-flagship',
    index: '01',
    title: 'AKA ALEX Flagship Release',
    subtitle: 'Full single, music video, and automated promo suite',
    category: 'Music & VFX',
    status: 'In Production',
    client: 'AKA ALEX Music',
    lead: 'Alex Shreesh',
    nextMilestone: 'Final vocal master & VFX lock',
    deliveryDate: 'Q2 2025',
    coverImage: STUDIO_PHOTOS.vocalPassionate,
    summary:
      'End-to-end flagship studio production uniting live booth tracking, clean mixing, VFX title sequences, and coordinated YouTube and Spotify publishing.',
    objective:
      'Establish the signature sound and warm amber visual language of Alex Shreesh Music Studio across streaming and video platforms.',
    deliverables: [
      'Mastered stereo audio + instrumental version for Spotify',
      '4K official music video with animated VFX title pack',
      '5 vertical teaser cuts for Facebook Reels and Shorts',
      'Press artwork kit in dark and clean white layouts',
    ],
  },
  {
    id: 'proj-reels-engine',
    index: '02',
    title: 'Short FB Video Engine',
    subtitle: 'Repeatable vertical video pipeline for weekly drops',
    category: 'Short Video',
    status: 'Post & VFX',
    client: 'Studio & Partner Artists',
    lead: 'Jacksion',
    nextMilestone: 'Template batch approval',
    deliveryDate: 'Q2 2025',
    coverImage: STUDIO_PHOTOS.studioAmberSmile,
    summary:
      'A fast, repeatable 9:16 editing system designed to turn raw studio sessions into engaging Facebook Reels, YouTube Shorts, and promotional clips.',
    objective:
      'Keep the studio publishing consistently between major singles without sacrificing visual craft or audio clarity.',
    deliverables: [
      'Big-and-small animated lyric caption presets',
      '15s, 30s, and 45s pacing templates for FB video ads',
      'Direct studio sound sync and loudness normalization',
    ],
  },
  {
    id: 'proj-ad-suite',
    index: '03',
    title: 'Commercial Ad Design Suite',
    subtitle: 'Future-ready VFX promos, posters, and brand campaigns',
    category: 'Ad Design',
    status: 'Upcoming',
    client: 'Open for Brand Bookings',
    lead: 'MiyaBrinsh',
    nextMilestone: 'Brand motion kit rollout',
    deliveryDate: 'Q3 2025',
    coverImage: STUDIO_PHOTOS.studioCrimsonSmile,
    summary:
      'Expanding Alex Shreesh Music Studio beyond music into commercial ad design, motion banners, and short animated video ads for artists and businesses.',
    objective:
      'Offer clients a single studio partner for original music hooks, voiceover, VFX animation, and finished ad creatives.',
    deliverables: [
      'Animated product and event promo ad formats',
      'Custom sound logo and short-form background score',
      'Multi-ratio social export bundle (16:9, 1:1, 9:16)',
    ],
  },
];

export const ROADMAP_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 1,
    code: '01',
    title: 'Foundation & Concept',
    subtitle: 'Identity, crew & creative direction',
    window: 'Jan – Mar',
    summary:
      'Lock studio visual identity, celebrate the February 4 promotions, finalize songwriting briefs, and configure the online showcase.',
  },
  {
    phase: 2,
    code: '02',
    title: 'Music, VFX & Short Reels',
    subtitle: 'Recording, compositing & vertical cuts',
    window: 'Mar – Jun',
    summary:
      'Track and master vocals, build kinetic text VFX packs, and produce the first wave of Facebook Reels and YouTube Shorts.',
  },
  {
    phase: 3,
    code: '03',
    title: 'Ad Design & Launch Automation',
    subtitle: 'Distribution, ads & ongoing bookings',
    window: 'May – Aug',
    summary:
      'Publish final YouTube and Spotify releases, open commercial ad design slots, and run automated rollout campaigns.',
  },
];

export const ROADMAP_TASKS: RoadmapTask[] = [
  { id: 't1', phase: 1, title: 'Studio palette & brand kit', owner: 'Alex Shreesh', dateRange: 'Jan 5–28', startCol: 1, spanCols: 1, status: 'Done' },
  { id: 't2', phase: 1, title: 'Crew promotions & role alignment', owner: 'MiyaBrinsh · Jacksion', dateRange: 'Feb 4', startCol: 2, spanCols: 1, status: 'Done' },
  { id: 't3', phase: 1, title: 'Songwriting & beat selection', owner: 'Alex Shreesh', dateRange: 'Feb 10 – Mar 18', startCol: 2, spanCols: 2, status: 'Done' },
  { id: 't4', phase: 2, title: 'Vocal booth tracking & mixing', owner: 'Alex Shreesh', dateRange: 'Mar 12 – Apr 20', startCol: 3, spanCols: 2, status: 'Active' },
  { id: 't5', phase: 2, title: 'Kinetic text & VFX compositing', owner: 'MiyaBrinsh', dateRange: 'Apr 1 – May 18', startCol: 4, spanCols: 2, status: 'Active' },
  { id: 't6', phase: 2, title: 'Short FB video & reel batch', owner: 'Jacksion', dateRange: 'Apr 22 – Jun 15', startCol: 4, spanCols: 3, status: 'Active' },
  { id: 't7', phase: 3, title: 'Spotify & YouTube release drop', owner: 'Alex Shreesh', dateRange: 'May 25 – Jun 30', startCol: 5, spanCols: 2, status: 'Scheduled' },
  { id: 't8', phase: 3, title: 'Ad design kit & client campaigns', owner: 'MiyaBrinsh', dateRange: 'Jun 20 – Aug 4', startCol: 6, spanCols: 2, status: 'Scheduled' },
  { id: 't9', phase: 3, title: 'Ongoing creator & studio bookings', owner: 'Full Crew', dateRange: 'Jul 5 – Aug 30', startCol: 7, spanCols: 2, status: 'Scheduled' },
];

export const NEXT_STEPS = [
  {
    step: '01',
    title: 'Connect official YouTube & Spotify URLs',
    detail: 'Open Studio Manager to paste your live channel, artist profile, and newest track links.',
    owner: 'Alex Shreesh',
  },
  {
    step: '02',
    title: 'Upload short FB video reels & VFX clips',
    detail: 'Add YouTube Shorts, Facebook Reel links, or direct MP4 previews straight into the Vault.',
    owner: 'Jacksion',
  },
  {
    step: '03',
    title: 'Publish ad design & campaign packages',
    detail: 'Expand the studio catalog with upcoming brand promos, posters, and animated motion ads.',
    owner: 'MiyaBrinsh',
  },
  {
    step: '04',
    title: 'Run live deck pitches & open bookings',
    detail: 'Launch Auto-Play Deck for client presentations and review incoming inquiries in the Inbox.',
    owner: 'Full Crew',
  },
];

export const STUDIO_THEMES: {
  id: StudioThemeId;
  name: string;
  description: string;
  swatches: [string, string, string];
}[] = [
  {
    id: 'studio-amber',
    name: 'Studio Amber',
    description: 'Matched to your warm amber LED booth photos.',
    swatches: ['#0b0a09', '#1f1b18', '#f27d24'],
  },
  {
    id: 'editorial-ivory',
    name: 'Editorial Ivory',
    description: 'Bright press-deck layout with warm amber accent.',
    swatches: ['#f5f3ef', '#ffffff', '#c9580c'],
  },
  {
    id: 'crimson-stage',
    name: 'Crimson Stage',
    description: 'Deep studio charcoal paired with warm crimson glow.',
    swatches: ['#0d090a', '#24191c', '#e5484d'],
  },
  {
    id: 'midnight-cobalt',
    name: 'Midnight Cobalt',
    description: 'Cool dark control room with crisp cobalt highlight.',
    swatches: ['#080b10', '#182130', '#3b82f6'],
  },
];
