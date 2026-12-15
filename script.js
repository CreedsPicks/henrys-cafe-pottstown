// Henry's Cafe — site interactions

// Header background on scroll
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Mobile nav
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
});
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", "false");
  nav.classList.remove("open");
}));

// Open / closed status — Thu, Fri, Sat 6pm–10pm Eastern
const OPEN_DAYS = [4, 5, 6]; // Thu=4, Fri=5, Sat=6
function updateStatus() {
  const el = document.getElementById("open-status");
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" }));
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const openToday = OPEN_DAYS.includes(day);
  const isOpen = openToday && mins >= 18 * 60 && mins < 22 * 60;
  let text;
  if (isOpen) text = "Open now · until 10pm";
  else if (openToday && mins < 18 * 60) text = "Opens tonight at 6pm";
  else {
    const names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    let d = (day + 1) % 7;
    while (!OPEN_DAYS.includes(d)) d = (d + 1) % 7;
    text = `Closed · opens ${d === (day + 1) % 7 ? "tomorrow" : names[d]} at 6pm`;
  }
  el.classList.toggle("open", isOpen);
  el.classList.toggle("closed", !isOpen);
  el.querySelector(".status-text").textContent = text;
}
updateStatus();
setInterval(updateStatus, 60_000);

// Reveal on scroll
const els = document.querySelectorAll(".section-head, .pillars > div, .about-card, .menu-col, .quotes figure, .know-item");
if ("IntersectionObserver" in window) {
  els.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  els.forEach((el) => io.observe(el));
}

document.getElementById("year").textContent = new Date().getFullYear();
