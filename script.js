const $ = id => document.getElementById(id);
let name = "", soundOn = true, audio, typer, opening = false;

function show(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === id));
  window.scrollTo(0, 0);
}

// ---------- Sound (made in the browser, no files needed) ----------
function beep(freq, delay = 0, length = 0.25) {
  if (!soundOn) return;
  audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  const o = audio.createOscillator(), g = audio.createGain();
  const t = audio.currentTime + delay;
  o.type = "triangle";
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.2, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + length);
  o.connect(g).connect(audio.destination);
  o.start(t);
  o.stop(t + length);
}
const tune = () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => beep(f, i * 0.16, 0.35));
$("sound").onclick = () => { soundOn = !soundOn; $("sound").textContent = soundOn ? "🔊" : "🔇"; };

// ---------- 1. Name ----------
$("nameForm").onsubmit = e => {
  e.preventDefault();
  name = $("nameInput").value.trim();
  if (!name) {
    const card = document.querySelector(".card");
    card.classList.remove("shake");
    void card.offsetWidth; // restart animation
    card.classList.add("shake");
    return;
  }
  beep(660);
  $("boxTitle").textContent = `${name}, this gift is only for you 🎁`;
  show("s-box");
};

// ---------- 2. Gift ----------
function openGift() {
  if (opening) return;
  opening = true;
  $("gift").classList.add("open");
  [200, 300, 400, 500].forEach((f, i) => beep(f, i * 0.2));
  setTimeout(celebrate, 1700);
}
$("openBtn").onclick = $("gift").onclick = openGift;

// ---------- 3. Celebration ----------
function celebrate() {
  show("s-wish");
  tune();

  $("title").innerHTML = "";
  ["Happy", "New", "Year"].forEach((word, w) => {
    const holder = document.createElement("div");
    holder.style.display = "inline-block";
    holder.style.margin = "0 10px";
    [...word].forEach((ch, i) => {
      const s = document.createElement("span");
      s.textContent = ch;
      s.style.animationDelay = (w * 4 + i) * 0.1 + "s";
      holder.appendChild(s);
    });
    $("title").appendChild(holder);
  });

  $("year").textContent = newYear;
  $("sisName").textContent = `💖 ${name} 💖`;
  typeText(`My dear sister, may ${newYear} bring you happiness, success and lots of smiles. Thank you for being the best part of our home. Keep shining! ✨`);

  for (let i = 0; i < 6; i++) setTimeout(() => firework(Math.random() * innerWidth, Math.random() * innerHeight * 0.6), i * 400);
  for (let i = 0; i < 14; i++) setTimeout(balloon, i * 250);
}

function typeText(text) {
  clearInterval(typer);
  const chars = [...text];
  let i = 0;
  $("typed").textContent = "";
  typer = setInterval(() => {
    $("typed").textContent += chars[i++];
    if (i >= chars.length) clearInterval(typer);
  }, 40);
}

// ---------- Countdown ----------
const now = new Date();
// In January, greet the current year; otherwise the coming one
const newYear = now.getMonth() === 0 ? now.getFullYear() : now.getFullYear() + 1;
function countdown() {
  const left = new Date(newYear, 0, 1) - new Date();
  if (left <= 0) { $("countdown").textContent = `🎉 ${newYear} is here! 🎉`; return; }
  const s = Math.floor(left / 1000);
  $("countdown").textContent = `⏳ ${Math.floor(s / 86400)}d ${Math.floor(s / 3600) % 24}h ${Math.floor(s / 60) % 60}m ${s % 60}s to go`;
}
countdown();
setInterval(countdown, 1000);

function balloon() {
  const b = document.createElement("div");
  b.className = "balloon";
  b.textContent = ["🎈", "🎈", "🎉", "💖", "⭐"][Math.floor(Math.random() * 5)];
  b.style.left = Math.random() * 90 + "vw";
  b.style.animationDuration = 4 + Math.random() * 4 + "s";
  b.onclick = e => { e.stopPropagation(); beep(900, 0, 0.1); firework(e.clientX, e.clientY); b.remove(); };
  b.onanimationend = () => b.remove();
  document.body.appendChild(b);
}

// ---------- 4. Cards ----------
$("nextBtn").onclick = () => { beep(700); show("s-cards"); };
document.querySelectorAll(".flip").forEach(card => card.onclick = () => {
  card.classList.toggle("on");
  beep(800, 0, 0.15);
  if (document.querySelectorAll(".flip.on").length === 4) {
    $("final").textContent = `Woooow ${name}! You opened them all 🥳 Happy New Year ${newYear}!`;
    tune();
    for (let i = 0; i < 8; i++) setTimeout(() => firework(Math.random() * innerWidth, Math.random() * innerHeight * 0.7), i * 250);
  }
});

$("replayBtn").onclick = () => {
  opening = false;
  clearInterval(typer);
  $("gift").classList.remove("open");
  $("final").textContent = "";
  $("nameInput").value = "";
  document.querySelectorAll(".flip").forEach(c => c.classList.remove("on"));
  show("s-name");
};

// ---------- Fireworks ----------
const canvas = $("sky"), ctx = canvas.getContext("2d");
let dots = [];
function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
addEventListener("resize", resize);
resize();

function firework(x, y) {
  const hue = Math.random() * 360;
  for (let i = 0; i < 70; i++) {
    const a = Math.random() * Math.PI * 2, v = Math.random() * 6 + 1;
    dots.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, hue });
  }
}

addEventListener("pointerdown", e => {
  if ($("s-wish").classList.contains("active") && !e.target.closest("button, .balloon")) {
    firework(e.clientX, e.clientY);
    beep(300 + Math.random() * 500, 0, 0.15);
  }
});

(function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots = dots.filter(d => d.life > 0);
  dots.forEach(d => {
    d.x += d.vx; d.y += d.vy; d.vy += 0.07; d.life -= 0.014;
    ctx.fillStyle = `hsla(${d.hue}, 100%, 65%, ${Math.max(d.life, 0)})`;
    ctx.beginPath();
    ctx.arc(d.x, d.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(draw);
})();