const entrance = document.querySelector("#entrance");
const site = document.querySelector("#site");
const sections = [...document.querySelectorAll("[data-section]")];
const navLinks = [...document.querySelectorAll("[data-page]")];
const images = [
  { file: "title-still", label: "Title still", alt: "Cleo upside down beside the vampirebabygirl title" },
  { file: "scene-5", label: "Cleo and Mike", alt: "Two characters talk in a red and teal bedroom" },
  { file: "scene-6", label: "In the therapist’s office", alt: "Cleo in a warmly lit room lined with books" },
  { file: "scene-10", label: "Cleo", alt: "Close-up of Cleo with books behind her" },
  { file: "scene-9", label: "The therapist", alt: "A woman in glasses and a pink shirt speaks" },
  { file: "slate", label: "On set · clapperboard", alt: "A vampirebabygirl clapperboard" }
];
let imageIndex = 0;
const thumbnails = document.querySelector("#thumbnails");
images.forEach((pic, i) => {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.image = i;
  button.setAttribute("aria-label", pic.label);
  button.innerHTML = `<img src="assets/${pic.file}.webp" alt="" loading="lazy">`;
  button.addEventListener("click", () => showImage(i));
  thumbnails.append(button);
});
function showImage(i) {
  imageIndex = (i + images.length) % images.length;
  const pic = images[imageIndex];
  const image = document.querySelector("#gallery-image");
  image.src = `assets/${pic.file}.webp`;
  image.alt = pic.alt;
  document.querySelector("#gallery-caption").textContent = `${imageIndex + 1} / ${images.length} · ${pic.label}`;
  [...thumbnails.children].forEach((button, n) => button.setAttribute("aria-pressed", String(n === imageIndex)));
}
document.querySelector("#prev-image").addEventListener("click", () => showImage(imageIndex - 1));
document.querySelector("#next-image").addEventListener("click", () => showImage(imageIndex + 1));
showImage(0);

function renderRoute() {
  const route = location.hash.slice(1);
  const active = sections.find(section => section.id === route);
  entrance.hidden = Boolean(active);
  site.hidden = !active;
  sections.forEach(section => { section.hidden = section !== active; });
  navLinks.forEach(link => {
    if (link.dataset.page === route) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.title = active ? `${route[0].toUpperCase() + route.slice(1)} — vampirebabygirl` : "vampirebabygirl — The Film";
  window.scrollTo(0, 0);
}
document.querySelector("#enter-button").addEventListener("click", () => { location.hash = "campaign"; });
function exit() { location.hash = "entrance"; }
document.querySelector("#exit-button").addEventListener("click", exit);
document.querySelector("#footer-exit").addEventListener("click", exit);
document.addEventListener("keydown", event => {
  if (location.hash !== "#gallery") return;
  if (event.key === "ArrowLeft") showImage(imageIndex - 1);
  if (event.key === "ArrowRight") showImage(imageIndex + 1);
});
window.addEventListener("hashchange", renderRoute);
renderRoute();

// Optional approved assets and campaign links are configured in content.js.
if (filmContent.filmLogo) {
  document.querySelectorAll(".film-logo, .header-logo, .page-title").forEach(el => {
    if (!el.matches(".film-logo, .header-logo") && !el.closest(".campaign-heading")) return;
    const img = document.createElement("img");
    img.src = filmContent.filmLogo; img.alt = "vampirebabygirl";
    el.replaceChildren(img);
    el.classList.add("official-logo");
  });
}
if (filmContent.productionLogo) {
  const img = document.createElement("img");
  img.src = filmContent.productionLogo; img.alt = "Nicole Tragedia Films";
  document.querySelector(".production-name").replaceChildren(img);
}
const campaignButton = document.querySelector(".primary-button");
campaignButton.href = filmContent.campaignUrl;
campaignButton.firstChild.textContent = filmContent.campaignLabel + " ";
document.querySelector(".small-note").textContent = filmContent.campaignSource;
const previewLink = document.querySelector("#preview-link");
previewLink.href = filmContent.campaignUrl;
if (filmContent.videoFile || filmContent.videoEmbed) {
  const player = document.createElement(filmContent.videoFile ? "video" : "iframe");
  if (filmContent.videoFile) {
    player.src = filmContent.videoFile; player.controls = true; player.poster = "assets/scene-5.webp";
  } else {
    player.src = filmContent.videoEmbed; player.title = "vampirebabygirl campaign video";
    player.allowFullscreen = true;
  }
  player.className = "campaign-player";
  previewLink.replaceWith(player);
}
const teamGrid = document.querySelector("#team-grid");
filmContent.team.forEach(person => {
  const card = document.createElement("article"); card.className = person.featured ? "person-card featured-person" : "person-card";
  const portrait = document.createElement("div"); portrait.className = "portrait-placeholder";
  if (person.photo) {
    const img = document.createElement("img"); img.src = person.photo; img.alt = person.name;
    portrait.append(img);
  } else {
    const initials = document.createElement("span"); initials.textContent = person.initials;
    portrait.append(initials);
  }
  const name = document.createElement("h2"); name.textContent = person.name;
  const role = document.createElement("p"); role.textContent = person.role;
  card.append(portrait, name, role);
  if (person.bio) {
    const paragraphs = Array.isArray(person.bio) ? person.bio : [person.bio];
    paragraphs.forEach(text => {
      const bio = document.createElement("p"); bio.className = "person-bio";
      bio.textContent = text; card.append(bio);
    });
  }
  teamGrid.append(card);
});
if (filmContent.team.every(person => person.photo && person.bio)) document.querySelector("#team-note").hidden = true;
if (filmContent.contactEmail) {
  const link = document.createElement("a"); link.href = "mailto:" + filmContent.contactEmail;
  link.className = "primary-button"; link.textContent = filmContent.contactEmail;
  document.querySelector("#email-note").replaceWith(link);
}
const skipLink = document.querySelector("#skip-link");
function updateSkip() { skipLink.href = site.hidden ? "#enter-button" : "#main-content"; }
window.addEventListener("hashchange", updateSkip);
skipLink.addEventListener("click", event => {
  event.preventDefault();
  (site.hidden ? document.querySelector("#enter-button") : document.querySelector("#main-content")).focus();
});
updateSkip();
