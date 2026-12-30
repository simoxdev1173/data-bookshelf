import { books, email, github, language, pages, t } from "./content.js";
import { mountPlot } from "./plot.js";

const find = selector => document.querySelector(selector);
const dialog = find("dialog");
const spread = find("article");
const sound = find(".sound");
const icon = name => `<svg aria-hidden="true"><use href="assets/art/icons.svg#${name}"/></svg>`;
let audio;
let chapter;
let pageIndex = 0;
let clock;

function chime(pitch) {
  if (!audio || sound.getAttribute("aria-pressed") !== "true") return;
  const tone = audio.createOscillator();
  const gain = audio.createGain();
  tone.frequency.value = pitch;
  gain.gain.setValueAtTime(.065, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .27);
  tone.connect(gain).connect(audio.destination);
  tone.start();
  tone.stop(audio.currentTime + .3);
}

sound.addEventListener("click", () => {
  const enabled = sound.getAttribute("aria-pressed") !== "true";
  audio ??= new AudioContext();
  audio.resume();
  sound.setAttribute("aria-pressed", String(enabled));
  sound.innerHTML = icon(enabled ? "Volume2" : "VolumeX");
  chime(660);
});

function updateClock() {
  find("time").textContent = clock.format(new Date());
}

function renderShelf() {
  const arabic = language.value === "ar";
  document.documentElement.lang = language.value;
  document.documentElement.dir = arabic ? "rtl" : "ltr";
  find(".brand span").textContent = t("Mohammed El Attar", "Mohammed El Attar", "محمد العطار");
  find(".download span").textContent = t("Download CV", "Télécharger le CV", "تحميل السيرة");
  find("h1").innerHTML = t("Mohammed’s <span>Bookshelf</span>", "La <span>bibliothèque</span> de Mohammed", "<span>مكتبة</span> محمد");
  document.title = find("h1").textContent + " · Mohammed El Attar";
  find(".intro p").textContent = t("Full-stack Developer · Big Data & AI", "Développeur full-stack · Big Data et IA", "مطوّر ويب متكامل · البيانات الضخمة والذكاء الاصطناعي");
  find(".hint span").textContent = t("Pick a book!", "Choisis un livre !", "اختر كتاباً!");
  find(".envelope span").textContent = t("Contact me", "Contact", "راسلني");
  find(".place span").textContent = t("Rabat, Morocco", "Rabat, Maroc", "الرباط، المغرب");
  sound.title = t("Sound effects", "Effets sonores", "المؤثرات الصوتية");
  sound.setAttribute("aria-label", sound.title);
  find(".close").setAttribute("aria-label", t("Close", "Fermer", "إغلاق"));
  find(".prev").setAttribute("aria-label", t("Previous page", "Page précédente", "الصفحة السابقة"));
  find(".next").setAttribute("aria-label", t("Next page", "Page suivante", "الصفحة التالية"));
  clock = new Intl.DateTimeFormat(language.value, { timeZone: "Africa/Casablanca", hour: "2-digit", minute: "2-digit" });
  updateClock();

  const spines = books.map(({ id, title, icon: symbol }, index) => `
    <button class="book" data-book="${id}" style="--order:${index}">
      <span class="spine">
        <span class="band"></span>
        ${icon(symbol)}
        <span class="title" dir="auto">${t(...title)}</span>
        <span class="band"></span>
      </span>
    </button>`);
  find(".first .books").innerHTML = spines.slice(0, 4).join("");
  find(".last .books").innerHTML = spines.slice(4).join("");
  find(".robot").setAttribute("aria-label", find(".book[data-book=ai]").textContent.trim());
  for (const trigger of document.querySelectorAll("[data-book]")) {
    trigger.setAttribute("aria-haspopup", "dialog");
  }
}

find(".scene").addEventListener("click", event => {
  const trigger = event.target.closest("button[data-book]");
  if (trigger) openBook(trigger);
});

function illustration(page) {
  if (page.video) return `<video controls playsinline preload="none" poster="assets/work/${page.video}.webp"
    aria-label="${page.title}" src="assets/work/${page.video}.mp4"></video>`;
  if (page.logo) return `<img class="logo" src="assets/work/${page.logo}.png" alt="">`;
  if (page.image) return `<img src="assets/${page.image}" alt="">`;
  if (page.icon) return icon(page.icon);
  return "";
}

function renderPage() {
  const page = chapter[pageIndex];
  const id = dialog.dataset.open;
  const action = page.action || t("Visit website", "Voir le site", "زيارة الموقع");
  const copy = t("Copy email", "Copier l’adresse", "نسخ البريد");
  spread.innerHTML = `
    <div class="visual">${illustration(page)}</div>
    <div class="copy">
      ${page.date ? `<strong dir="auto">${page.date}</strong>` : ""}
      <h3>${page.title}</h3>
      <p>${page.text}</p>
      ${page.note ? `<p>${page.note}</p>` : ""}
      ${page.tags ? `<ul dir="ltr">${page.tags.map(tag => `<li>${tag}</li>`).join("")}</ul>` : ""}
      ${page.link ? `<a class="action" href="${page.link}" target="_blank" rel="noopener">${action} ${icon("ArrowUpRight")}</a>` : ""}
      ${id === "contact" ? `
        <a href="mailto:${email}" class="email" dir="ltr">${email}</a>
        <button class="action copy-email">${icon("Copy")} ${copy}</button>
        <a class="action" href="${github}">${icon("Github")} GitHub</a>` : ""}
    </div>`;
  if (id === "data") mountPlot(find(".visual"));
  if (id === "contact") find(".copy-email").addEventListener("click", copyEmail);
  find(".pager").hidden = chapter.length < 2;
  find(".pager span").textContent = `${pageIndex + 1} / ${chapter.length}`;
  spread.scrollTop = 0;
}

async function copyEmail(event) {
  const button = event.currentTarget;
  try {
    await navigator.clipboard.writeText(email);
    button.innerHTML = icon("Check") + t("Copied!", "Copié !", "تم النسخ");
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(find(".email"));
    button.textContent = t("Select and copy the address", "Copiez l’adresse sélectionnée", "انسخ العنوان المحدد");
  }
}

function openBook(trigger) {
  const id = trigger.dataset.book;
  const title = id === "contact" ? find(".envelope span") : find(`.book[data-book="${id}"] .title`);
  const bounds = trigger.getBoundingClientRect();
  dialog.style.setProperty("--from-x", bounds.left + bounds.width / 2 - innerWidth / 2 + "px");
  dialog.style.setProperty("--from-y", bounds.top + bounds.height / 2 - innerHeight / 2 + "px");
  dialog.style.setProperty("--cover", getComputedStyle(trigger).getPropertyValue("--cover"));
  dialog.dataset.open = id;
  find("#book-name").textContent = title.textContent;
  chapter = pages()[id];
  pageIndex = 0;
  renderPage();
  dialog.showModal();
  chime(523);
}

function turn(step) {
  if (chapter.length < 2) return;
  pageIndex = (pageIndex + step + chapter.length) % chapter.length;
  renderPage();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const angle = (document.dir === "rtl" ? -1 : 1) * step * 16;
    spread.animate([
      { transform: `perspective(850px) rotateY(${angle}deg)`, opacity: .42 },
      { transform: "perspective(850px) rotateY(0deg)", opacity: 1 }
    ], { duration: 320, easing: "ease-out" });
  }
  chime(step > 0 ? 659 : 494);
}

find(".prev").addEventListener("click", () => turn(-1));
find(".next").addEventListener("click", () => turn(1));
find(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  if (dialog.open) return;
  spread.replaceChildren();
  chime(392);
});
dialog.addEventListener("keydown", event => {
  if (chapter.length < 2 || event.target.closest("video") || event.altKey || event.metaKey) return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    turn((event.key === "ArrowRight") === (document.dir === "ltr") ? 1 : -1);
  }
});
language.addEventListener("change", () => {
  renderShelf();
  try {
    localStorage.setItem("language", language.value);
  } catch {
    // Keep the selection for this page when storage is unavailable.
  }
});
renderShelf();
setInterval(updateClock, 1000);
