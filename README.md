# A Little Birthday Surprise ❤️

A cinematic, interactive love-letter website — built as a private digital birthday experience, not a template. Four acts, one continuous emotional arc: anticipation → your story → her beginning → the celebration.

---

## 1. Project overview

This is a React + Vite single-page site. It opens with a quiet, dark scene that slowly reveals itself, then moves through a real-time countdown, an animated love letter, a scrapbook-style memory gallery, a list of reasons you love her, a deeply emotional "31 August 2005" scene, an interactive birthday cake, a hidden secret message, and a celebratory finale with a replay button.

Every piece of personal content — her name, the letter, the memories, the reasons, the secret message, the final message — lives in **one file**: `src/data/birthdayContent.js`. You never need to touch component code to personalize the site.

The site is mobile-first, works with no photos or music added (it degrades gracefully to elegant placeholders), and respects `prefers-reduced-motion`.

---

## 2. Installation

You'll need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install
```

## 3. Run it locally (`npm run dev`)

```bash
npm run dev
```

This starts a local dev server (usually at `http://localhost:5173`). Open it in your browser — resize the window or use your browser's device toolbar to check how it looks on mobile.

## 4. Build for production (`npm run build`)

```bash
npm run build
```

This creates an optimized `dist/` folder ready to deploy anywhere static. You can preview the production build locally with:

```bash
npm run preview
```

---

## 5. How to add photos

1. Put your photos in `public/images/memories/`.
2. Name them (or rename them to) `memory-01.jpg` through `memory-06.jpg` — or use any filenames you like, as long as you update the paths in step "Where to edit memories" below.
3. If you don't add photos, the gallery still works perfectly — it shows a soft gradient placeholder instead of a broken image.

Recommended: portrait-ish photos (roughly 4:5 ratio) look best, since the polaroid frames crop to that shape. Keep each image under ~500KB for fast loading — most phone photos will need resizing/compressing first.

## 6. Where to add music

Put a single audio file at:

```
public/audio/birthday-song.mp3
```

The floating music button in the bottom-right corner will automatically start working once the file exists. If there's no file, the button simply doesn't appear — the site never shows an error. The music never autoplays (browsers block this anyway); she has to tap to play it, and it fades in and out smoothly.

---

## 7. Where to edit everything personal

Open **`src/data/birthdayContent.js`**. Everything below is a field in that one file.

### Where to edit her name
```js
person: {
  name: "My Love",       // ← change this
  ...
}
```
(The name field is available for your own reference — the current copy speaks to her directly rather than printing her name, but you can drop `birthdayContent.person.name` into any text field if you'd like it to appear somewhere.)

### Where to edit the birthday
```js
person: {
  birthDate: "31 August 2005",              // her birth date, shown in Act 3
  celebrationDate: "2026-08-31T00:00:00",   // the date the countdown counts to
}
```
Use the `YYYY-MM-DDTHH:MM:SS` format for `celebrationDate` — the countdown uses the visitor's own browser clock, so this should be in the timezone you want the "day" to start in.

### Where to edit the letter
```js
letter: {
  title: "My Love,",
  paragraphs: [
    "Today isn't just another day.",
    // add or remove lines freely — each becomes its own animated line
  ],
}
```

### Where to edit memories
```js
memories: {
  items: [
    {
      image: "/images/memories/memory-01.jpg",
      title: "The Beginning",
      caption: "Where it all started.",
    },
    // add, remove, or reorder entries; 4–8 works best for the layout
  ],
}
```

### Where to edit "Things I Love About You"
```js
reasons: {
  items: [
    { index: "01", title: "Your Smile", description: "..." },
    // add \n inside a description for a line break, like the "Simply You" card
  ],
}
```

### Where to edit the "31 August 2005" scene
```js
birthStory: {
  lines: [
    "Somewhere in this world...",
    "a little girl was born.",
    // each line appears one at a time, slowly
  ],
  closing: "Happy Birthday.",
}
```

### Where to edit the secret message
```js
secretMessage: {
  teaser: "I have one more thing to tell you...",
  lines: [
    "If I had to choose you again...",
    // ...
  ],
}
```

### Where to edit the final message
```js
finalMessage: {
  heading: "Happy Birthday, My Love ❤️",
  dateStamp: "31 • 08 • 2005",
  lines: [ "Another year of you.", /* ... */ ],
  signature: "Yours, always. ❤️",
  replay: "Replay Our Story ↻",
}
```

Save the file, refresh your browser, and your changes appear immediately (with `npm run dev` running).

---

## 8. Deploying to Vercel

No backend, no environment variables, no configuration needed.

1. Push this project to a GitHub (or GitLab/Bitbucket) repository.
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import that repository.
3. Vercel will auto-detect it as a Vite project — leave the default build settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Click **Deploy**. That's it — you'll get a live URL to share.

Alternatively, using the Vercel CLI from this folder:

```bash
npm install -g vercel
vercel
```

---

## Project structure

```
src/
  components/       All UI pieces — one file per section/effect
  data/
    birthdayContent.js   ← all personal text and image paths live here
  hooks/
    useCountdown.js       real-time countdown logic
    useReducedMotion.js   respects OS-level reduced motion setting
    useAudio.js            play/pause/fade for the music control
  utils/
    deviceTier.js          scales particle counts down on weaker devices
public/
  images/memories/  ← put her photos here
  audio/             ← put birthday-song.mp3 here
```

## Notes

- If you skip photos and music entirely, the site still works beautifully — nothing breaks, nothing throws a console error.
- The whole experience respects `prefers-reduced-motion`: if that's enabled on her device, animations become much quieter automatically.
- Everything is built mobile-first and tested down to a 375px-wide screen.
