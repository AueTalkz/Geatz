/**
 * Personal story, principles, skills, tools, contact, and optional resume items.
 * Edit this file to update the About and Contact pages.
 */

export const profile = {
  name: 'Geatz',
  role: 'Video Editor & Content Creator',
  email: 'itzgeatz@gmail.com',
  location: '',
  portrait: '/geatz-portrait.jpg',
  twoLiner: [
    "I'm Geatz — a self-driven video editor & storyteller who turns raw timelines into cuts people actually finish watching.",
    'From late-night college experiments to punchy Tamil & English edits, I chase rhythm, clarity, and emotion over empty effects.',
  ],
  tagline: 'I edit videos, shape hooks, and obsess over why people keep watching.',
  tanglishLine: 'Chumma effects illa — story connect aagura maari cut.',
  /**
   * Add real URLs only. Empty strings are intentionally hidden (no dead # links).
   */
  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/itz_geatz/' },
    { label: 'YouTube', url: '' },
  ],
};

export const story = {
  en: [
    "Not too long ago, I was just another fresher trying to figure out what came next.",
    "School was done. College was done. But knowing what to do next wasn't exactly part of the syllabus.",
    "I started experimenting.",
    "Editing. Content. Scripts. Ideas. Projects. A lot of things that worked — and a lot that didn't.",
    "Somewhere along the way, I realized I wasn't interested in just making things look good.",
    "I wanted to understand why people watch, what makes content connect, and how an idea can become something real.",
    "That's what I'm building now.",
  ],
  enKicker: 'Still learning. Still experimenting. Still building.',
  ta: [
    "Konjam naal munnadi varaikum, naanum oru ordinary fresher thaan — next enna panrathu nu puriyama suthitu irunthen.",
    "School mudinjithu. College mudinjithu. Aana life-la next enna panrathu nu entha syllabus layum illaye.",
    "Appo thaan experiment panna start pannen.",
    "Editing. Content. Scripts. Ideas. Projects. Neraya try pannen — sila vishayam workout aachu, neraya aagala.",
    "Poga poga oru vishayam purinjithu: enakku chumma paaka nalla irukku-nu video edit panrathula interest illa.",
    "Makkal yen oru video paakuranga? Oru content eppadi connect aaguthu? Atha purinjikka aasa patten.",
    "Ippo atha thaan build pannitu irukken.",
  ],
  taKicker: 'Still learning. Still experimenting. Still building.',
};

export const pillars = [
  {
    num: '01',
    slug: 'Edit',
    tagline: 'Make it worth watching.',
    desc: 'From raw footage to final cut — pacing, clarity, sound, and visual punch tuned to hold attention.',
    cta: 'Watch the work',
    to: '/work',
  },
  {
    num: '02',
    slug: 'Create',
    tagline: 'Shape it before the timeline.',
    desc: 'Hooks, storytelling beats, and content structure. Good edits start with a clear idea, not inside Premiere.',
    cta: 'Explore all cuts',
    to: '/work',
  },
  {
    num: '03',
    slug: 'Think',
    tagline: 'Know why it connects.',
    desc: 'Audience first, ego second. Every cut, sound cue, and frame has to earn its place.',
    cta: 'My story & rules',
    to: '/about',
  },
];

export const principles = [
  {
    num: '01',
    title: 'Understand the audience.',
    desc: 'Who is watching? What do they already know? What should they feel or understand by the end?',
  },
  {
    num: '02',
    title: 'Make the idea clear.',
    desc: 'If you need a paragraph to explain the concept, it is not ready to edit yet. Clarity comes first.',
  },
  {
    num: '03',
    title: 'Build the story.',
    desc: 'Not every video needs a three-act arc, but every video needs a direction and a reason to exist.',
  },
  {
    num: '04',
    title: 'Let the edit support it.',
    desc: 'Every cut, sound hit, and transition should serve the message — never show off over it.',
  },
  {
    num: '05',
    title: "Cut what doesn't matter.",
    desc: "The strongest edit is usually the one where you removed the most. If it doesn't add, it subtracts.",
  },
];

export const skills = [
  'Video Editing',
  'Content Creation',
  'Script Writing',
  'Short-Form Content',
  'Storytelling',
  'Content Strategy',
  'AI-Assisted Workflows',
];

export const tools = [
  'Premiere Pro',
  'Filmora',
  'Photoshop',
  'AI Creative Tools',
];

/**
 * Optional resume sections shown on the About page when populated.
 * Example entry:
 *   { title: 'Degree / Role', place: 'College / Company', year: '2022–2025', note: 'Optional line' }
 */
export const education = [];
export const experience = [];
