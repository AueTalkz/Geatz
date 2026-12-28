# Geatz — Portfolio

Loud, poster-style portfolio site for **Geatz** — Video Editor & Content Creator.

## Design System
- **Palette:** Cobalt Blue `#2433d6`, Deep Ink `#17123f`, Gold `#ffb000`, Pink `#d9106a`, White `#ffffff`
- **Type:** `Anek Latin` (variable font — narrow heavy headings, regular body)
- **Signature:** Full-width film reel strip beneath the large `Geatz` hero wordmark; pauses on hover/focus and stops under `prefers-reduced-motion`
- **Pages:** Home, Work, Scripts, About, Contact (with legacy `/work/:id`, `/create`, and `/think` routes redirecting cleanly)

## Editing Content

### 1. Videos & Scripts (`src/data/work.js`)
Add any Google Drive video (or unlisted YouTube URL / direct `.mp4` link) using one line:

```js
v('DRIVE_FILE_ID', 'Title', 'Creator', 'optional note', {
  featured: true,
  role: 'Editor',
  client: 'Brand Name',
  result: 'Key result',
})
```

Categories: `'Creator'`, `'Brands & tech'`, `'Pop culture'`.

For scripts, set `docUrl` to your real Google Docs link so the card opens the document directly.

### 2. Story, Contact & Resume (`src/data/story.js`)
- Update `profile.email` (`itzgeatz@gmail.com` by default).
- Add real URLs to `profile.socials` (empty URLs stay hidden so there are never dead `#` links).
- Edit English (`story.en`) and Tanglish (`story.ta`) lines, `principles`, `skills`, and `tools`.
- Populate `education` and `experience` arrays to display your resume sections on the About page.

## Local Development & Build

```bash
npm install
npm run dev      # local preview
npm run lint     # run oxlint
npm run build    # production output in dist/
```

## Deploy
Push to GitHub (`origin/main`) if Netlify is connected (`netlify.toml` and `public/_redirects` handle SPA routing), or upload `dist/` directly to Netlify.

## Checklist Before Sharing
1. Test in a private window to confirm every thumbnail and video plays.
2. Host large videos (500–840 MB) on YouTube as unlisted for smoother playback than Google Drive.
3. Confirm you have permission to display every brand and pop-culture clip.
4. Add role, client, and result metadata for each brand video in `src/data/work.js`.
5. Add real Instagram and YouTube links in `src/data/story.js`.
6. Keep private resume files (with phone numbers) outside any publicly shared Drive folder.
