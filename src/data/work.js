/**
 * Central video catalogue for Geatz.
 *
 * Add any Google Drive video with one line:
 *   v('DRIVE_FILE_ID', 'Title', 'Creator', 'optional note', { aspectRatio: '9:16' })
 *
 * Categories: 'Creator' | 'Brands & tech' | 'Pop culture'
 * Ratios:     '9:16' (Vertical Reel / Short) | '16:9' (Widescreen)
 */

export const CATEGORIES = ['All', 'Creator', 'Brands & tech', 'Pop culture'];
export const RATIOS = ['All', '9:16', '16:9'];

const POSTER_THEMES = [
  { bg: '#2433d6', fg: '#ffffff', accent: '#ffb000' },
  { bg: '#d9106a', fg: '#ffffff', accent: '#ffb000' },
  { bg: '#17123f', fg: '#ffffff', accent: '#ffb000' },
  { bg: '#ffb000', fg: '#17123f', accent: '#d9106a' },
];

let nextId = 1;

function isBareDriveId(source) {
  return Boolean(source) && !/^https?:\/\//i.test(source) && /^[a-zA-Z0-9_-]{15,}$/.test(source);
}

export function v(sourceId, title, category, note = '', extra = {}) {
  const index = nextId++;
  const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'cut'}-${index}`;
  const theme = POSTER_THEMES[(index - 1) % POSTER_THEMES.length];
  const localDriveThumb = isBareDriveId(sourceId) ? `/thumbnails/drive/${sourceId}.jpg` : '';

  return {
    id: slug,
    index: String(index).padStart(2, '0'),
    source: sourceId || '',
    title,
    category,
    note,
    aspectRatio: extra.aspectRatio || '16:9',
    featured: Boolean(extra.featured),
    role: extra.role || '',
    client: extra.client || '',
    result: extra.result || '',
    thumbnail: extra.thumbnail || localDriveThumb,
    theme,
  };
}

/**
 * Portfolio videos (verified from Geatz's shared Google Drive folder).
 * Ratios verified from actual Drive video frame dimensions:
 *   800x1422 / 720x1280 -> '9:16'
 *   800x450               -> '16:9'
 */
export const videos = [
  // ── Featured picks (shown on Home) ──
  v(
    '1Vzo2Dgqt4w0qK42sqS365bb4s6-tVTsc',
    'Day 1',
    'Creator',
    'Talking-head creator edit built around tight pacing and kinetic typography.',
    { featured: true, role: 'Editor', aspectRatio: '9:16' }
  ),
  v(
    '1B_bT0UipyKiZ8-0FKG_6zz1xPutaQJWA',
    'Before / After — Day 1',
    'Creator',
    'Side-by-side breakdown showing the jump from raw cut to finished Day 1 edit.',
    { featured: true, role: 'Editor', aspectRatio: '9:16' }
  ),
  v(
    '1PAr2RBEwwKsY2rshlbkPXoT3I-_4oq4x',
    'Pal VS Nari',
    'Pop culture',
    'Fast-paced visual edit built around character interaction, compositing, and comedic timing.',
    { featured: true, role: 'Editor & VFX', aspectRatio: '9:16', thumbnail: '/thumbnails/pal-vs-nari.jpg' }
  ),
  v(
    '105XuzOgdReeeCfgj9r1tObdIWM-y1Ykf',
    'Top 3 Samsung Phones',
    'Brands & tech',
    'Tech edit from the Tamil Tech Project folder.',
    { featured: true, client: 'Tamil Tech Project', aspectRatio: '9:16' }
  ),

  // ── Creator ──
  v(
    '1B0YO1BCkaFrHOJvNdEs2MFyPEzvad0kc',
    'Copyright Strikes Explained',
    'Creator',
    'Creator explainer breaking down copyright strikes clearly.',
    { aspectRatio: '16:9' }
  ),
  v(
    '1i_4pA7ev-RpUDfBB4EpfOepHZqJkVutb',
    'Mrtt Edit',
    'Creator',
    'Short-form creator cut from the portfolio Drive.',
    { aspectRatio: '9:16' }
  ),

  // ── Brands & tech ──
  v(
    '1S5ZYsn8kQcDRAD0FmeLbW3vwpPnjjXQF',
    'Bamboo Lyf',
    'Brands & tech',
    'Brand reel cut.',
    { aspectRatio: '9:16' }
  ),
  v(
    '1ea8IWHjOwe4mLN1XuejTuqsLRg8KZ6hb',
    'Bolt',
    'Brands & tech',
    'Final product/brand reel.',
    { aspectRatio: '9:16' }
  ),
  v(
    '1U-hiyrr7jyBZqwA1jS6Kb4crRKvPLnNt',
    'Samsung Deals',
    'Brands & tech',
    'Vertical tech deals showcase cut.',
    { aspectRatio: '9:16' }
  ),
  v(
    '19kKyAUoyRJ0OwsjSW7q8ScULlonv2chz',
    'Sanchar Saathi',
    'Brands & tech',
    'Widescreen tech explainer edit.',
    { aspectRatio: '16:9' }
  ),

  // ── Pop culture ──
  v(
    'https://youtube.com/shorts/RbBlLzwSCCs',
    'Palworld vs Nintendo — Parithabangal Meme',
    'Pop culture',
    'Published YouTube Short (Yeshwin Official).',
    { client: 'Yeshwin Official', aspectRatio: '9:16' }
  ),
  v(
    '1xfw7ARUtrzZ5tBs9cganI4Dmphf3dZCQ',
    'Best Power Rangers Series',
    'Pop culture',
    'Nostalgia ranking edit.',
    { aspectRatio: '16:9' }
  ),
  v(
    '1fx5XENsozv_tKGa3d87aCuW8b3H3ncVC',
    'Legendz ZA',
    'Pop culture',
    'Gaming / pop-culture cut.',
    { aspectRatio: '16:9' }
  ),
  v(
    '1cbZzH7GEx_-DWv346q38TSimTay23ug9',
    'Marakama Check Pannavendiya Animez',
    'Pop culture',
    'Tamil anime recommendations for AueTalkz.',
    { client: 'AueTalkz', aspectRatio: '16:9' }
  ),
  v(
    '1kGMahcli8K5MvRr87JVgmSPOsryPFA5S',
    'Ranking Spider-Man Series',
    'Pop culture',
    'Spider-Man series ranking edit.',
    { aspectRatio: '16:9' }
  ),
  v(
    '11kUcDR4xxg2LIRNoq6XzJ4aspyC6wXd0',
    'Shinchan Edit',
    'Pop culture',
    'Schinchann Vdo1 cut.',
    { aspectRatio: '16:9' }
  ),
  v(
    '1wAuXjZaMmE2Mqx99v3kPnXanrw_xOvSw',
    'Solo Leveling S2 Roast',
    'Pop culture',
    'Anime commentary and roast edit.',
    { aspectRatio: '16:9' }
  ),
  v(
    '1JhVdrL4Ejj8x9i0ORdNEIq1Tz-JgYp0F',
    'Boruto Two Blue Vortex Ch. 16 — Sumire Is Mad',
    'Pop culture',
    'Tamil manga breakdown for GeatzTalkz.',
    { client: 'GeatzTalkz', aspectRatio: '16:9' }
  ),
  v(
    '1u1fVg86zp0HoFzEk9A4zQ8CFoxQPAI2R',
    'Must Watch These Shows in Tamil',
    'Pop culture',
    'Ben 10, Spider-Man, and Power Rangers picks for AueTalkz.',
    { client: 'AueTalkz', aspectRatio: '16:9' }
  ),
  v(
    '1qhwjLlzf4ON4PlyldvpVhOJ-GSTT_RGx',
    'மறக்கபட்ட TV Shows',
    'Pop culture',
    'Forgotten Tamil TV shows throwback for AueTalkz.',
    { client: 'AueTalkz', aspectRatio: '16:9' }
  ),
  v(
    '1q75gT11flSDIhNfmGbTB7PLwQo1fBW4c',
    'Top 3 Animes in 2025',
    'Pop culture',
    'Short-form anime countdown.',
    { aspectRatio: '9:16' }
  ),
];

export const featuredVideos = videos.filter((item) => item.featured).slice(0, 4);

export function getCategoryPillClass(category) {
  if (category === 'Creator') return 'chip-gold';
  if (category === 'Brands & tech') return 'chip-blue';
  if (category === 'Pop culture') return 'chip-pink';
  return 'chip-glass';
}
