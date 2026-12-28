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
  const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'cut'}-${index}`;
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
 * Portfolio videos (all verified from Geatz's shared Google Drive folder).
 * Note: Script1.mp4 is excluded because it is listed as a duplicate of Bamboo Lyf in REDESIGN.md.
 */
export const videos = [
  // ── Featured picks (shown on Home) ──
  v(
    '1Vzo2Dgqt4w0qK42sqS365bb4s6-tVTsc',
    'Day 1',
    'Creator',
    'Talking-head creator edit built around tight pacing and kinetic typography.',
    { featured: true, role: 'Editor', thumbnail: '/thumbnails/creator-craft.jpg' }
  ),
  v(
    '1B_bT0UipyKiZ8-0FKG_6zz1xPutaQJWA',
    'Before / After — Day 1',
    'Creator',
    'Side-by-side breakdown showing the jump from raw cut to finished Day 1 edit.',
    { featured: true, role: 'Editor' }
  ),
  v(
    '1PAr2RBEwwKsY2rshlbkPXoT3I-_4oq4x',
    'Pal VS Nari',
    'Pop culture',
    'Fast-paced visual edit built around character interaction, compositing, and comedic timing.',
    { featured: true, role: 'Editor & VFX', thumbnail: '/thumbnails/pal-vs-nari.jpg' }
  ),
  v(
    '105XuzOgdReeeCfgj9r1tObdIWM-y1Ykf',
    'Top 3 Samsung Phones',
    'Brands & tech',
    'Tech edit from the Tamil Tech Project folder.',
    { featured: true, client: 'Tamil Tech Project' }
  ),

  // ── Creator ──
  v(
    '1B0YO1BCkaFrHOJvNdEs2MFyPEzvad0kc',
    'Copyright Strikes Explained',
    'Creator',
    'Creator explainer breaking down copyright strikes clearly.'
  ),
  v(
    '1i_4pA7ev-RpUDfBB4EpfOepHZqJkVutb',
    'Mrtt Edit',
    'Creator',
    'Content edit from the portfolio Drive.'
  ),

  // ── Brands & tech ──
  v(
    '1S5ZYsn8kQcDRAD0FmeLbW3vwpPnjjXQF',
    'Bamboo Lyf',
    'Brands & tech',
    'Brand video cut.'
  ),
  v(
    '1ea8IWHjOwe4mLN1XuejTuqsLRg8KZ6hb',
    'Bolt',
    'Brands & tech',
    'Final product/brand edit.'
  ),
  v(
    '1U-hiyrr7jyBZqwA1jS6Kb4crRKvPLnNt',
    'Samsung Deals',
    'Brands & tech',
    'Tech deals showcase cut.'
  ),
  v(
    '19kKyAUoyRJ0OwsjSW7q8ScULlonv2chz',
    'Sanchar Saathi',
    'Brands & tech',
    'Tech explainer edit.'
  ),

  // ── Pop culture ──
  v(
    'https://youtube.com/shorts/RbBlLzwSCCs',
    'Palworld vs Nintendo — Parithabangal Meme',
    'Pop culture',
    'Published YouTube Short (Yeshwin Official).',
    { client: 'Yeshwin Official' }
  ),
  v(
    '1xfw7ARUtrzZ5tBs9cganI4Dmphf3dZCQ',
    'Best Power Rangers Series',
    'Pop culture',
    'Nostalgia ranking edit.',
    { thumbnail: '/thumbnails/retro-tv.jpg' }
  ),
  v(
    '1fx5XENsozv_tKGa3d87aCuW8b3H3ncVC',
    'Legendz ZA',
    'Pop culture',
    'Gaming / pop-culture cut.'
  ),
  v(
    '1cbZzH7GEx_-DWv346q38TSimTay23ug9',
    'Marakama Check Pannavendiya Animez',
    'Pop culture',
    'Tamil anime recommendations for AueTalkz.',
    { client: 'AueTalkz' }
  ),
  v(
    '1kGMahcli8K5MvRr87JVgmSPOsryPFA5S',
    'Ranking Spider-Man Series',
    'Pop culture',
    'Spider-Man series ranking edit.',
    { thumbnail: '/thumbnails/retro-tv.jpg' }
  ),
  v(
    '11kUcDR4xxg2LIRNoq6XzJ4aspyC6wXd0',
    'Shinchan Edit',
    'Pop culture',
    'Schinchann Vdo1 cut.'
  ),
  v(
    '1wAuXjZaMmE2Mqx99v3kPnXanrw_xOvSw',
    'Solo Leveling S2 Roast',
    'Pop culture',
    'Anime commentary and roast edit.'
  ),
  v(
    '1JhVdrL4Ejj8x9i0ORdNEIq1Tz-JgYp0F',
    'Boruto Two Blue Vortex Ch. 16 — Sumire Is Mad',
    'Pop culture',
    'Tamil manga breakdown for GeatzTalkz.',
    { client: 'GeatzTalkz' }
  ),
  v(
    '1u1fVg86zp0HoFzEk9A4zQ8CFoxQPAI2R',
    'Must Watch These Shows in Tamil',
    'Pop culture',
    'Ben 10, Spider-Man, and Power Rangers picks for AueTalkz.',
    { client: 'AueTalkz', thumbnail: '/thumbnails/retro-tv.jpg' }
  ),
  v(
    '1qhwjLlzf4ON4PlyldvpVhOJ-GSTT_RGx',
    'மறக்கபட்ட TV Shows',
    'Pop culture',
    'Forgotten Tamil TV shows throwback for AueTalkz.',
    { client: 'AueTalkz' }
  ),
  v(
    '1q75gT11flSDIhNfmGbTB7PLwQo1fBW4c',
    'Top 3 Animes in 2025',
    'Pop culture',
    'Short-form anime countdown.'
  ),
];

export const featuredVideos = videos.filter((item) => item.featured).slice(0, 4);

/**
 * Scripts shown on the Scripts page (real Google Docs from Geatz Video & Content.docx).
 */
export const scripts = [
  {
    id: 'the-intro',
    num: '01',
    title: 'The Intro',
    tag: 'Storytelling',
    desc: 'Personal storytelling and creator introduction script for freshers figuring out what comes next.',
    docUrl: 'https://docs.google.com/document/d/1MSEJ8uiaKzvVusgvQ-_rS4Fp-NMu8pejP2qxOoOhBjE/edit?usp=drive_link',
    excerpt: 'Neenga oru Fresher ahh illa college padikarengala — opens with a direct hook and camera beat.',
  },
  {
    id: 'the-plan',
    num: '02',
    title: 'The Plan',
    tag: 'Strategy',
    desc: 'Series planning script mapping out the main content direction after the intro video.',
    docUrl: 'https://docs.google.com/document/d/1C-LKoy1to12y-JJsrtBc4ePien1aM6XeFXO1D_dtWFM/edit?usp=drive_link',
    excerpt: 'Breaks down the plan for the next videos with meme-beat pacing cues.',
  },
  {
    id: 'itz-geatz-intro',
    num: '03',
    title: 'Itz Geatz Intro',
    tag: 'Creator intro',
    desc: 'Channel intro script reflecting on college, job hunting, failing, and starting again.',
    docUrl: 'https://docs.google.com/document/d/1RXRMscHdt0URAn1QJCBHSBSl_yxIfZqh5VldltP9BMo/edit?usp=drive_link',
    excerpt: 'Life la oru stage varum — Padichom, work try pandrom, fail aanom, again elundhu odarom.',
  },
];

export function getCategoryPillClass(category) {
  if (category === 'Creator') return 'chip-gold';
  if (category === 'Brands & tech') return 'chip-blue';
  if (category === 'Pop culture') return 'chip-pink';
  return 'chip-glass';
}
