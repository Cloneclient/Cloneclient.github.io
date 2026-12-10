// Add your public links here.
const DOWNLOAD_URL = "";
const DISCORD_URL = "";

const toggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));

const download = document.getElementById("downloadBtn");
if (DOWNLOAD_URL.trim()) {
  download.href = DOWNLOAD_URL;
  download.removeAttribute("aria-disabled");
  download.classList.remove("disabled");
}
["discordTop", "discordHero", "discordBottom"].forEach(id => {
  const el = document.getElementById(id);
  if (DISCORD_URL.trim()) el.href = DISCORD_URL;
});
