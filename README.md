# A little site for her 💜

A simple, no-build website with three sections — **Entertain Me**, **Video Suggestions**,
and **Memories** — plus a **Note of the Day** love letter and a **Music of the Day**
player. It's just HTML/CSS/JS, so there's nothing to install or compile.

## Sample data included

So you can see everything working right away, this comes filled in with mock
content:
- 4 placeholder photos in `images/` (generated gradients, not real photos) —
  3 have captions, 1 doesn't, so you can see both looks.
- A short placeholder chime at `audio/our-song.mp3` standing in for a real song
  (it's just a few tones — not an actual song, for copyright reasons).
- A sample name (`Sarah`), a sample love letter, and a sample list of facts.

Swap all of this out for the real thing whenever you're ready — the sections
below tell you exactly which file to edit and which folder to drop files
into. The **video playlist still needs your real YouTube playlist ID**
(see below) since that one has to point at an actual playlist you own or like.

## What to edit

Everything you'll want to personalize lives in plain files:

| What | File | How |
|---|---|---|
| Her name (shown at the top) | `script.js` | Edit the `HER_NAME` value at the very top |
| Random facts | `data/facts.js` | Add/remove lines in the `FACTS` list |
| YouTube playlist | `data/playlist.js` | Paste your playlist ID into `PLAYLIST_ID` |
| Photos & captions | `data/images.js` + `images/` folder | See below |
| Love letter | `data/note.js` | Edit the `NOTE_OF_THE_DAY` text |
| Song of the day | `data/music.js` + `audio/` folder | See below |

### Adding the YouTube playlist
1. Open your playlist on YouTube.
2. Copy the part of the URL after `list=`, e.g. for
   `https://www.youtube.com/playlist?list=PLxxxxxxxx` you'd copy `PLxxxxxxxx`.
3. Paste it into `data/playlist.js` as `PLAYLIST_ID`.
4. The playlist must be **Public** or **Unlisted** (not Private) for the embed to work.

### Adding photos for Memories
1. Put your image files (jpg/png) directly inside the `images/` folder.
2. Open `data/images.js` and list the filenames, e.g.:
   ```js
   const IMAGES = ["trip-to-paris.jpg", "first-date.jpg"];
   ```
3. **Captions are optional and automatic**: to caption a photo, add a plain
   `.txt` file with the *same name* right next to it in `images/`
   (e.g. `trip-to-paris.jpg` → `trip-to-paris.txt`, containing just the caption
   text). No matching `.txt` file? The photo shows on its own, no caption.
4. As long as `IMAGES` is empty, the site automatically shows an
   "under construction" message instead — so it's safe to publish before
   you've added any photos.

### Writing the love letter
Open `data/note.js` and replace the text inside the quotes. Use `\n\n` where
you want a new paragraph. It shows up when she taps the envelope on the site.

### Adding a song of the day
1. Put an mp3 file directly inside the `audio/` folder.
2. Open `data/music.js` and fill in the filename and title:
   ```js
   const MUSIC_OF_THE_DAY = {
     file: "our-song.mp3",
     title: "Our Song",
   };
   ```
3. **Caption is optional and automatic**, same as photos: add a plain `.txt`
   file with the *same name* as the mp3, also inside `audio/`
   (e.g. `our-song.mp3` → `our-song.txt`). No matching `.txt` file? The
   player just shows the title, no caption.
4. As long as `file` is left as `""`, the site shows a "no song yet" message
   instead of the player — so it's safe to publish before you've added one.

Keep mp3 files reasonably small (a few MB) since GitHub Pages serves them
directly — a normal 3-4 minute song is no problem.

## Hosting it on GitHub Pages (free)

1. Create a new **public** repository on GitHub (e.g. `for-sarah`).
2. Upload all these files/folders to it, keeping the same structure
   (`index.html`, `style.css`, `script.js`, `data/`, `images/` all at the top level).
3. In the repo, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to `Deploy from a branch`,
   pick the `main` branch and `/ (root)` folder, then **Save**.
5. After a minute or two, your site will be live at:
   `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`

That's it — no build tools, no npm, no server. Any time you want to change a
fact, swap the playlist, add a photo, or write a new note, just edit the file
and push the change; GitHub Pages updates automatically.

## A note on testing locally

Photo and song captions are loaded from their `.txt` files at runtime, which
only works when the page is served over `http(s)` — not when you just
double-click `index.html` and open it as a `file://` page (browsers block
this for security reasons). GitHub Pages handles this automatically once
it's live.

To preview locally before pushing, double-click:
- **Mac/Linux**: `preview-mac-linux.command`
- **Windows**: `preview-windows.bat`

Either one starts a tiny local server and opens the site at
`http://localhost:8000` with everything — captions included — working
exactly as it will once hosted. Requires Python installed (already on
most Macs/Linux; on Windows get it from python.org if `python` isn't found).
Close the terminal window it opens (or press Ctrl+C) to stop it.
