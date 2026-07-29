// ---- Edit her name here ----
const HER_NAME = "Kiana";
document.getElementById("herName").textContent = HER_NAME;
document.title = HER_NAME;

// ---- Card navigation ----
const cardNav = document.getElementById("cardNav");
const panels = document.querySelectorAll(".panel");

cardNav.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  const targetId = card.dataset.target;
  showPanel(targetId);
});

document.querySelectorAll(".back").forEach((btn) => {
  btn.addEventListener("click", () => {
    panels.forEach((p) => (p.hidden = true));
    cardNav.hidden = false;
  });
});

function showPanel(id) {
  panels.forEach((p) => (p.hidden = p.id !== id));
  cardNav.hidden = true;
  document.getElementById(id).scrollIntoView({ behavior: "smooth", block: "start" });

  if (id === "entertain") showRandomFact();
  if (id === "videos") loadPlaylist();
  if (id === "memories") loadGallery();
}

// ---- Entertain Me ----
const factText = document.getElementById("factText");
document.getElementById("newFactBtn").addEventListener("click", showRandomFact);

function showRandomFact() {
  const fact = FACTS[Math.floor(Math.random() * FACTS.length)];
  factText.textContent = fact;
}

// ---- Video Suggestions ----
let playlistLoaded = false;
function loadPlaylist() {
  if (playlistLoaded) return;
  const frame = document.getElementById("playlistFrame");
  frame.src = `https://www.youtube-nocookie.com/embed/videoseries?list=${PLAYLIST_ID}`;
  playlistLoaded = true;
}

// ---- Memories gallery ----
let galleryLoaded = false;

function baseName(filename) {
  return filename.replace(/\.[^/.]+$/, "");
}

async function fetchCaption(folder, filename) {
  try {
    const res = await fetch(`${folder}/${baseName(filename)}.txt`);
    if (!res.ok) return "";
    const text = (await res.text()).trim();
    return text;
  } catch (err) {
    return "";
  }
}

async function loadGallery() {
  if (galleryLoaded) return;
  galleryLoaded = true;

  const gallery = document.getElementById("gallery");
  const notice = document.getElementById("constructionNotice");
  const sub = document.getElementById("memoriesSub");

  if (!IMAGES || IMAGES.length === 0) {
    notice.hidden = false;
    sub.hidden = true;
    return;
  }

  sub.hidden = true;

  const items = await Promise.all(
    IMAGES.map(async (file) => ({
      file,
      caption: await fetchCaption("images", file),
    }))
  );

  items.forEach(({ file, caption }) => {
    const item = document.createElement("div");
    item.className = "gallery-item";
    item.innerHTML = `
      <img src="images/${file}" alt="${caption || ""}" loading="lazy">
      ${caption ? `<div class="gallery-caption">${caption}</div>` : ""}
    `;
    gallery.appendChild(item);
  });
}

// ---- Note of the day / envelope ----
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const letterText = document.getElementById("letterText");
const envelopeHint = document.getElementById("envelopeHint");
const closeLetterBtn = document.getElementById("closeLetterBtn");

letterText.textContent = NOTE_OF_THE_DAY;

envelope.addEventListener("click", () => {
  envelope.classList.add("open");
  envelopeHint.hidden = true;
  letter.hidden = false;
  letter.scrollIntoView({ behavior: "smooth", block: "center" });
});

closeLetterBtn.addEventListener("click", () => {
  envelope.classList.remove("open");
  envelopeHint.hidden = false;
  letter.hidden = true;
});

// ---- Music of the day ----
(function musicPlayer() {
  const playerCard = document.getElementById("playerCard");
  const noSongNotice = document.getElementById("noSongNotice");

  if (!MUSIC_OF_THE_DAY || !MUSIC_OF_THE_DAY.file) {
    playerCard.hidden = true;
    noSongNotice.hidden = false;
    return;
  }

  const audio = document.getElementById("audioEl");
  const vinyl = document.getElementById("vinyl");
  const playBtn = document.getElementById("playBtn");
  const seek = document.getElementById("seek");
  const timeDisplay = document.getElementById("timeDisplay");
  const trackTitle = document.getElementById("trackTitle");
  const trackCaption = document.getElementById("trackCaption");

  trackTitle.textContent = MUSIC_OF_THE_DAY.title || "Song title";
  audio.src = `audio/${MUSIC_OF_THE_DAY.file}`;

  fetchCaption("audio", MUSIC_OF_THE_DAY.file).then((caption) => {
    trackCaption.textContent = caption;
    trackCaption.hidden = !caption;
  });

  function formatTime(sec) {
    if (!isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
    } else {
      audio.pause();
    }
  });

  audio.addEventListener("play", () => {
    playBtn.textContent = "❚❚";
    vinyl.classList.add("spinning");
  });

  audio.addEventListener("pause", () => {
    playBtn.textContent = "▶";
    vinyl.classList.remove("spinning");
  });

  audio.addEventListener("ended", () => {
    playBtn.textContent = "▶";
    vinyl.classList.remove("spinning");
    seek.value = 0;
  });

  audio.addEventListener("loadedmetadata", () => {
    seek.max = Math.floor(audio.duration) || 100;
    timeDisplay.textContent = `0:00 / ${formatTime(audio.duration)}`;
  });

  audio.addEventListener("timeupdate", () => {
    if (!seek.matches(":active")) {
      seek.value = Math.floor(audio.currentTime);
    }
    timeDisplay.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
  });

  seek.addEventListener("input", () => {
    audio.currentTime = seek.value;
  });
})();

// ---- Ambient floating hearts/petals background ----
(function ambientPetals() {
  const canvas = document.getElementById("petals");
  const ctx = canvas.getContext("2d");
  let w, h, petals;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  const colors = ["#ff5da2", "#a855f7", "#c9a0ff", "#ffd6ec"];

  function makePetals(count) {
    return Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 3 + Math.random() * 4,
      speed: 0.15 + Math.random() * 0.35,
      drift: Math.random() * 0.6 - 0.3,
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: 0.2 + Math.random() * 0.4,
    }));
  }

  petals = makePetals(window.innerWidth < 600 ? 18 : 32);

  function draw() {
    ctx.clearRect(0, 0, w, h);
    petals.forEach((p) => {
      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.opacity;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      p.y += p.speed;
      p.x += p.drift;
      if (p.y > h + 10) {
        p.y = -10;
        p.x = Math.random() * w;
      }
    });
    ctx.globalAlpha = 1;
    if (!prefersReduced) requestAnimationFrame(draw);
  }

  draw();
})();
