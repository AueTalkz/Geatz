/**
 * Central video and script catalogue for Geatz.
 *
 * Add any Google Drive video with one line:
 *   v('DRIVE_FILE_ID', 'Title', 'Creator', 'optional note')
 *
 * Categories: 'Creator' | 'Brands & tech' | 'Pop culture'
 *
 * You can also pass optional metadata as a 5th argument:
 *   v('DRIVE_FILE_ID', 'Title', 'Brands & tech', 'Product launch cut', {
 *     featured: true,
 *     role: 'Editor & Sound Designer',
 *     client: 'Brand Name',
 *     result: 'What it achieved',
 *   })
 *
 * Tip: For large files (500-840 MB), unlisted YouTube URLs stream faster
 * than Drive. Pass a full YouTube URL as the 1st argument and it works too.
 */

export const CATEGORIES = ['All', 'Creator', 'Brands & tech', 'Pop culture'];

const POSTER_THEMES = [
  { bg: '#2433d6', fg: '#ffffff', accent: '#ffb000' },
  { bg: '#d9106a', fg: '#ffffff', accent: '#ffb000' },
  { bg: '#17123f', fg: '#ffffff', accent: '#ffb000' },
  { bg: '#ffb000', fg: '#17123f', accent: '#d9106a' },
];

let nextId = 1;

export function v(sourceId, title, category, note = '', extra = {}) {
  const index = nextId++;
  const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${index}`;
  const theme = POSTER_THEMES[(index - 1) % POSTER_THEMES.length];

  return {
    id: slug,
    index: String(index).padStart(2, '0'),
    source: sourceId || '',
    title,
    category,
    note,
    featured: Boolean(extra.featured),
    role: extra.role || '',
    client: extra.client || '',
    result: extra.result || '',
    thumbnail: extra.thumbnail || '',
    theme,
  };
}

/**
 * Portfolio videos.
 * Replace '' with your Google Drive file ID or unlisted YouTube URL to play live.
 */
export const videos = [
  v(
    '',
    'Pal VS Nari',
    'Pop culture',
    'Fast-paced visual edit built around character interaction, compositing, VFX, and comedic timing.',
    { featured: true, role: 'Editor & VFX' }
  ),
  v(
    '',
    'Day 1 — Creator Journey',
    'Creator',
    'Short-form talking-head edit shaped around tight pacing and kinetic typography.',
    { featured: true, role: 'Editor & Sound Designer' }
  ),
  v(
    '',
    'Motion & VFX Showreel',
    'Creator',
    'Montage of speed ramps, clean plates, sound design, and motion graphics craft.',
    { featured: true, role: 'VFX & Motion Designer' }
  ),
  v(
    '',
    'Brand & Tech Showcase',
    'Brands & tech',
    'Slot ready for your next brand or tech edit — paste a Drive ID or YouTube URL in src/data/work.js.',
    { featured: true, role: 'Video Editor' }
  ),
];

export const featuredVideos = videos.filter((item) => item.featured).slice(0, 4);

/**
 * Scripts shown on the Scripts page.
 * Add each real Google Docs share link to `docUrl` to open it directly.
 */
export const scripts = [
  {
    id: 'the-intro',
    num: '01',
    title: 'The Intro',
    tag: 'Storytelling',
    desc: 'Personal storytelling and creator introduction script built to hook fast and sound human.',
    docUrl: '',
    excerpt: 'Written to introduce who I am, why I started experimenting, and why the story always beats the transition.',
  },
  {
    id: 'things-to-focus-on',
    num: '02',
    title: 'Things to Focus On',
    tag: 'Education',
    desc: 'Creator education piece breaking down audience-first content before flashy editing tricks.',
    docUrl: '',
    excerpt: 'A clear, structured rundown of clarity, pacing, hooks, and removing anything that fights the main point.',
  },
  {
    id: 'scripting',
    num: '03',
    title: 'Scripting',
    tag: 'Process',
    desc: 'My AI-assisted scripting workflow for turning rough thoughts into camera-ready lines.',
    docUrl: '',
    excerpt: 'How I pair fast outlining with my own voice so ideas stay sharp instead of sounding robotic.',
  },
  {
    id: 'the-plan',
    num: '04',
    title: 'The Plan',
    tag: 'Strategy',
    desc: 'Series planning and content structure mapping ideas from hook to upload.',
    docUrl: '',
    excerpt: 'Breaking big concepts into repeatable formats where every video has a single job and a reason to exist.',
  },
];

export function getCategoryPillClass(category) {
  if (category === 'Creator') return 'pill-gold';
  if (category === 'Brands & tech') return 'pill-blue';
  if (category === 'Pop culture') return 'pill-pink';
  return 'pill-white';
}
