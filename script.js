const $ = id => document.getElementById(id);

// Click -> 2 seconds processing -> open site
$("enter").onclick = () => {
  $("welcome").hidden = true;
  $("loader").hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => $("fill").classList.add("go")));
  setTimeout(() => $("status").textContent = "Almost ready...", 1100);
  setTimeout(openSite, 2000);
};

function openSite() {
  $("loader").hidden = true;
  $("site").hidden = false;
  type();
  const watcher = new IntersectionObserver(items => items.forEach(i => {
    if (i.isIntersecting) i.target.classList.add("show");
  }), { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(s => watcher.observe(s));
}

// Typing effect
const roles = ["Python Developer", "Backend Developer", "AI / ML Learner", "CSE Graduate"];
let r = 0, c = 0, deleting = false;
function type() {
  const word = roles[r];
  c += deleting ? -1 : 1;
  $("role").textContent = word.slice(0, c);
  let wait = deleting ? 45 : 90;
  if (c === word.length) { deleting = true; wait = 1200; }
  else if (c === 0) { deleting = false; r = (r + 1) % roles.length; }
  setTimeout(type, wait);
}

// Skill filters
const skills = {
  Programming: ["Python", "C", "C++", "SQL"],
  "Core CS": ["OOP", "Data Structures & Algorithms", "Problem-Solving", "Debugging"],
  Development: ["FastAPI", "Flask", "Django", "Streamlit"],
  Database: ["SQL", "MySQL", "SQLite"],
  Software: ["Backend Development", "REST APIs", "CRUD Operations", "SDLC Fundamentals"],
  Systems: ["Linux fundamentals", "Windows", "Command Line"],
  Tools: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Anaconda"]
};
function showSkills(group) {
  const list = group === "All" ? [...new Set(Object.values(skills).flat())] : skills[group];
  $("chips").replaceChildren(...list.map(s => {
    const el = document.createElement("span");
    el.className = "chip";
    el.textContent = s;
    return el;
  }));
  [...$("filters").children].forEach(b => b.classList.toggle("on", b.textContent === group));
}
["All", ...Object.keys(skills)].forEach(g => {
  const b = document.createElement("button");
  b.textContent = g;
  b.onclick = () => showSkills(g);
  $("filters").appendChild(b);
});
showSkills("All");

$("theme").onclick = () => document.body.classList.toggle("light");
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText("murmuarjun88@gmail.com");
    $("copy").textContent = "Copied ✔";
  } catch {
    $("copy").textContent = "Couldn't copy, please select the email";
  }
};