(() => {
  "use strict";
  const config = window.BIRTHDAY_CONFIG || {};
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const intro = $("#intro"), site = $("#birthday-site"), toast = $("#toast");
  let toastTimer;

  function showToast(message) {
    toast.textContent = message; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }
  function renderLetter() {
    const target = $("#love-letter");
    (config.letter || "").split(/\n\s*\n/).forEach((paragraph, index) => {
      const p = document.createElement("p"); p.textContent = paragraph;
      if (index === 0) p.classList.add("letter-greeting"); target.appendChild(p);
    });
  }
  function renderReasons() {
    (config.reasons || []).forEach((reason, index) => {
      const card = document.createElement("article"); card.className = "reason-card";
      card.style.setProperty("--card-index", index);
      const icon = document.createElement("span"); icon.className = "reason-icon"; icon.textContent = reason.icon || "♡";
      const title = document.createElement("h3"); title.textContent = reason.title || "A little thing";
      const text = document.createElement("p"); text.textContent = reason.text || "";
      card.append(icon, title, text); $("#reasons-grid").appendChild(card);
    });
  }
  function spawnHearts(count = 12) {
    const symbols = ["♡", "♥", "✧", "·"];
    for (let i = 0; i < count; i++) {
      const heart = document.createElement("span"); heart.className = "floating-heart";
      heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.setProperty("--drift", `${(Math.random() - .5) * 150}px`);
      heart.style.setProperty("--duration", `${3 + Math.random() * 3}s`);
      heart.style.animationDelay = `${Math.random() * 1.2}s`;
      document.body.appendChild(heart); setTimeout(() => heart.remove(), 7200);
    }
  }
  function confettiBurst() {
    const colors = ["#e99bb0", "#c8a6df", "#f5cf9b", "#fff", "#d77f9d"];
    for (let i = 0; i < 100; i++) {
      const piece = document.createElement("i"); piece.className = "confetti";
      piece.style.left = `${Math.random() * 100}vw`; piece.style.background = colors[i % colors.length];
      piece.style.setProperty("--fall-x", `${(Math.random() - .5) * 260}px`);
      piece.style.setProperty("--fall-rotate", `${Math.random() * 900 - 450}deg`);
      piece.style.animationDuration = `${2.1 + Math.random() * 2.4}s`;
      document.body.appendChild(piece); setTimeout(() => piece.remove(), 5000);
    }
  }
  $("#open-surprise").addEventListener("click", () => {
    $("#open-surprise").classList.add("opened"); intro.classList.add("intro-leaving");
    setTimeout(() => {
      intro.classList.add("is-hidden"); site.classList.remove("is-hidden"); site.classList.add("site-entering");
      document.body.classList.add("experience-open"); window.scrollTo({ top: 0, behavior: "instant" });
      setTimeout(() => site.classList.remove("site-entering"), 1200); spawnHearts(22);
    }, 780);
  });
  $("#hero-wish").addEventListener("click", () => {
    $("#wish").scrollIntoView({ behavior: "smooth" }); setTimeout(() => showToast("Make a wish, birthday girl. ✨"), 500);
  });
  $("#blow-candles").addEventListener("click", () => {
    $("#wish-result").classList.add("visible"); $("#blow-candles").classList.add("blown");
    confettiBurst(); spawnHearts(26);
  });
  $("#one-more").addEventListener("click", () => {
    const surprise = $("#extra-surprise"); surprise.classList.toggle("is-hidden");
    $("#one-more").textContent = surprise.classList.contains("is-hidden") ? "One More Surprise... ♡" : "Keep this close to your heart ♥";
    if (!surprise.classList.contains("is-hidden")) { surprise.scrollIntoView({ behavior: "smooth", block: "nearest" }); spawnHearts(12); }
  });

  const audio = $("#background-audio"), musicToggle = $("#music-toggle"), musicLabel = $("#music-label");
  if (config.musicFile) audio.src = config.musicFile;
  musicToggle.addEventListener("click", async () => {
    if (!config.musicFile) return showToast("Add your MP3 path in js/config.js to enable music. ♫");
    if (audio.paused) {
      try { await audio.play(); musicToggle.classList.add("playing"); musicLabel.textContent = "Music on"; musicToggle.setAttribute("aria-label", "Pause background music"); }
      catch { showToast("Your browser couldn't play this audio file."); }
    } else {
      audio.pause(); musicToggle.classList.remove("playing"); musicLabel.textContent = "Music off";
      musicToggle.setAttribute("aria-label", "Play background music");
    }
  });

  function setupCountdown() {
    const display = $("#countdown-display"), footnote = $("#countdown-footnote"), raw = config.nextMeetingDate;
    if (!raw || Number.isNaN(new Date(raw).getTime())) {
      display.innerHTML = '<p class="countdown-empty">Our next meeting doesn’t have a date yet.<br><em>But every day brings us one day closer.</em> ♡</p>';
      footnote.textContent = "Until then, you're never far from my thoughts."; return;
    }
    const target = new Date(raw);
    if (target.getTime() <= Date.now()) {
      display.innerHTML = '<p class="countdown-empty">The day we waited for is here. <em>Go make a beautiful memory.</em> ♥</p>';
      footnote.textContent = "This is only the beginning of more moments together."; return;
    }
    const labels = ["Days", "Hours", "Minutes", "Seconds"];
    function tick() {
      const remaining = Math.max(0, target.getTime() - Date.now());
      const values = [Math.floor(remaining / 86400000), Math.floor(remaining % 86400000 / 3600000),
        Math.floor(remaining % 3600000 / 60000), Math.floor(remaining % 60000 / 1000)];
      display.replaceChildren();
      values.forEach((value, index) => {
        const item = document.createElement("div"); item.className = "time-unit";
        const number = document.createElement("strong"); number.textContent = String(value).padStart(2, "0");
        const label = document.createElement("span"); label.textContent = labels[index]; item.append(number, label); display.appendChild(item);
      });
      if (remaining <= 0) { clearInterval(timer); footnote.textContent = "It's time for our next hello. ♥"; }
    }
    tick(); const timer = setInterval(tick, 1000); footnote.textContent = "Counting down to a moment worth waiting for.";
  }
  function closeLightbox() {
    $("#lightbox").classList.add("is-hidden"); document.body.classList.remove("modal-open"); $("#lightbox-image").src = "";
  }
  $("#lightbox-close").addEventListener("click", closeLightbox);
  $("#lightbox").addEventListener("click", event => { if (event.target === $("#lightbox")) closeLightbox(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeLightbox(); });
  window.addEventListener("scroll", () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    $("#reading-progress").style.width = `${scrollable > 0 ? window.scrollY / scrollable * 100 : 0}%`;
  }, { passive: true });

  renderLetter(); renderReasons(); setupCountdown();
})();