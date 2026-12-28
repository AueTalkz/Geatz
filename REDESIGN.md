# Geatz portfolio redesign

## 1. What was wrong with the old site
| Problem | Effect | Fix |
|---|---|---|
| Case studies said “Video coming soon” | No work could be watched | 19 videos from Drive, playable on site |
| 4 projects listed, 1 (Before / After) with no case study | Dead end: “Project not found” | One player for every video |
| Writing items looked clickable but opened nothing | Broken trust | Cards open the real Google Docs |
| Instagram and YouTube linked to `#`; email was `hello@geatz.com` | Visitors may fail to reach you | Email set to itzgeatz@gmail.com (from your resume); empty links removed |
| Five nav pages with overlapping content | Work was diluted | Home, Work, Scripts, About, Contact |
| Repeated text tickers, default Vite README | Decoration over work | One moving reel made of your videos |

## 2. Design direction
Loud, poster-like, built around the videos.

- **Colour:** blue `#2433d6`, ink `#17123f`, gold `#ffb000`, pink `#d9106a`, white.
- **Type:** Anek Latin; narrow heavy headings, regular body.
- **Signature:** a film reel of thumbnails under a very large “Geatz”. It pauses on hover and stops for reduced-motion users.
- **Voice:** short, first person, English with your Tanglish lines.

## 3. Pages
- **Home:** hero and reel, four selected videos, Edit / Create / Think.
- **Work:** filter by Creator, Brands & tech, Pop culture.
- **Scripts:** four scripts.
- **About:** story in English or Tanglish, principles, skills, education, work.
- **Contact:** email.

## 4. Files you will edit
- `src/data/work.js`: add a video with `v('DRIVE_FILE_ID','Title','Category','optional note')`.
- `src/data/story.js`: your story.
- `src/App.jsx`: pages. `src/index.css`: colours and type.

## 5. Run and deploy
    npm install
    npm run dev      # preview
    npm run build    # output in dist/
Push to GitHub if Netlify is connected to the repo, or drag `dist/` onto Netlify.

## 6. Before you share the link
1. Open the site in a private window and check that thumbnails load and videos play.
2. Move large videos (some are 500–840 MB) to YouTube as unlisted; Drive playback can be slow or hit limits.
3. Check you have the right to show each brand and pop-culture clip.
4. Add your role, client and result to each brand video.
5. Add real Instagram and YouTube links.
6. Your Drive folder is link-shared and holds a resume with your phone number. Move it out if you don't want that public.

## 7. Left out
- `Script1.mp4`: same file size as Bamboo Lyf, so likely a duplicate.
- “Basic Mistake Done By All”: I found no video for it in the folder.
- Tamil Tech Project folder: it returned no files to me.
