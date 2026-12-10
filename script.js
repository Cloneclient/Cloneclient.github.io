// Paste your public download URL and Discord invite below.
const DOWNLOAD_URL = "";
const DISCORD_URL = "";

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});

navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const downloadLink = document.getElementById("downloadLink");
if (DOWNLOAD_URL.trim()) {
  downloadLink.href = DOWNLOAD_URL;
  downloadLink.removeAttribute("aria-disabled");
  downloadLink.classList.remove("disabled");
}

const discordLink = document.getElementById("discordLink");
if (DISCORD_URL.trim()) discordLink.href = DISCORD_URL;
