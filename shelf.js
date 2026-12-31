import { books, contributions, email, github, language, pages, t } from "./content.js";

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

function setupContributions() {
  const note = find(".contributions");
  const { year, total, rows } = contributions;
  note.href = github;
  note.querySelector("strong").textContent = total;
  find(".contribution-year").textContent = year;
  find(".weeks").innerHTML = Array.from(rows[0], (_, week) => `
    <span class="week" style="--week:${week}">
      ${rows.map(row => row[week] ? `<span data-level="${row[week]}"></span>` : "").join("")}
    </span>`).join("");
  note.hidden = false;
  if (!("IntersectionObserver" in window)) return;
  note.classList.add("waiting");
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < .5) return;
    note.classList.replace("waiting", "revealed");
    observer.disconnect();
  }, { threshold: .5 });
  observer.observe(note);
}

function renderShelf() {
  const arabic = language.value === "ar";
  document.documentElement.lang = language.value;
  document.documentElement.dir = arabic ? "rtl" : "ltr";
  find(".brand span").textContent = t("Mohammed’s portfolio", "Le portfolio de Mohammed", "معرض أعمال محمد");
  find(".download span").textContent = t("Download CV", "Télécharger le CV", "تحميل السيرة");
  find("h1").innerHTML = t("Developer. <span>Big Data & AI.</span>", "Développeur. <span>Big Data & IA.</span>", "مطوّر. <span>بيانات ضخمة وذكاء اصطناعي.</span>");
  document.title = find(".brand").textContent + " · Mohammed El Attar";
  find(".intro p").textContent = t(
    "I build web apps, dashboards and Arabic AI assistants. I love making data useful, whether it helps someone compare mineral prices or flag a problem on their street.",
    "Je crée des applications web, des tableaux de bord et des assistants IA en arabe. J’aime rendre les données utiles, que ce soit pour comparer les prix des minerais ou signaler un problème dans sa rue.",
    "أطوّر تطبيقات ويب ولوحات بيانات ومساعدات ذكية باللغة العربية. أحبّ أن أرى الناس يستفيدون من البيانات، سواء لمقارنة أسعار المعادن أو للإبلاغ عن مشكلة في حيّهم."
  );
  find(".plant").setAttribute("aria-label", t("Water the plant", "Arroser la plante", "اسقِ النبتة"));
  find(".plant-status").textContent = "";
  find(".envelope span").textContent = t("Contact me", "Contact", "راسلني");
  find(".wall-postcard figcaption").textContent = t("Greetings from Rabat", "Le bonjour de Rabat", "تحية من الرباط");
  find(".wall-portrait span").textContent = t("Hi, I’m Mohammed!", "Moi, c’est Mohammed !", "مرحباً، أنا محمد!");
  find(".wall-study span").textContent = t("Big Data & AI at EST Salé", "Big Data et IA à l’EST Salé", "البيانات والذكاء الاصطناعي · EST Salé");
  find(".place span").textContent = t("Rabat, Morocco", "Rabat, Maroc", "الرباط، المغرب");
  find(".contribution-label").textContent = t("contributions", "contributions", "مساهمة");
  const month = new Intl.DateTimeFormat(language.value, { month: "short" });
  find(".months").innerHTML = Array.from({ length: 12 }, (_, index) =>
    `<span>${month.format(new Date(contributions.year, index, 1))}</span>`
  ).join("");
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

const plant = find(".plant");
plant.addEventListener("click", () => {
  if (plant.classList.contains("pouring")) return;
  const firstDrink = !plant.classList.contains("watered");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    plant.classList.add("pouring");
  }
  plant.classList.add("watered");
  chime(740);
  find(".plant-status").textContent = firstDrink
    ? t("The plant bloomed!", "La plante a fleuri !", "أزهرت النبتة!")
    : t("The plant got another drink!", "La plante a encore été arrosée !", "سُقيت النبتة مرة أخرى!");
});
for (const event of ["animationend", "animationcancel"]) {
  find(".water-can img").addEventListener(event, () => plant.classList.remove("pouring"));
}

function illustration(page) {
  if (page.logo) return `<img class="logo" src="assets/work/${page.logo}" alt="">`;
  if (page.image) return `<img src="assets/${page.image}" alt="">`;
  if (page.icon) return icon(page.icon);
  return "";
}

function pageLink(page) {
  if (!page.link) return "";
  const action = page.action || t("Visit website", "Voir le site", "زيارة الموقع");
  return `<a class="action" href="${page.link}" target="_blank" rel="noopener">${action} ${icon("ArrowUpRight")}</a>`;
}

function projectNote(project) {
  const { photos } = project;
  return `
    <li>
      <details class="project-note" data-cover="${project.cover}">
        <summary class="project-cover">
          <img class="cover-preview" src="assets/${photos[0].image}" alt="${photos[0].alt}">
          <span class="cover-caption">
            <img class="cover-sticker" src="assets/art/cover-${project.cover}.webp" alt="">
            <span>
              <span class="cover-title">${project.title}</span>
              <span class="cover-category">${project.category}</span>
            </span>
            ${icon("ChevronDown")}
          </span>
        </summary>
        <div class="note-body">
          <div class="photo-tabs" role="group" aria-label="${t("Screenshots", "Captures d’écran", "لقطات الشاشة")}">
            ${photos.map(({ image, label, alt }, index) => `
              <button class="photo-tab" aria-label="${label}" aria-describedby="photo-${project.cover}-${index}" aria-pressed="${index === 0}">
                <img id="photo-${project.cover}-${index}" src="assets/${image}" alt="${alt}" aria-hidden="true">
                <span>${label}</span>
              </button>`).join("")}
            <span class="photo-caption" aria-hidden="true">${photos[0].label}</span>
          </div>
          <h3>${t("Technologies used", "Technologies utilisées", "التقنيات المستخدمة")}</h3>
          <ul class="technologies" role="list">
            ${project.technologies.map(tech => `<li dir="ltr">${tech}</li>`).join("")}
          </ul>
          <p>${project.text}</p>
          <p>${project.note}</p>
          ${pageLink(project)}
        </div>
      </details>
    </li>`;
}

function renderProjectCollection({ projects }) {
  spread.innerHTML = `<ul class="project-covers" role="list">${projects.map(projectNote).join("")}</ul>`;
  const notes = spread.querySelectorAll(".project-note");
  notes.forEach((note, index) => {
    const preview = note.querySelector(".cover-preview");
    const tabs = note.querySelectorAll(".photo-tab");
    for (const tab of tabs) {
      tab.addEventListener("click", () => {
        const thumbnail = tab.querySelector("img");
        preview.src = thumbnail.src;
        preview.alt = thumbnail.alt;
        note.querySelector(".photo-caption").textContent = tab.getAttribute("aria-label");
        tabs.forEach(button => button.setAttribute("aria-pressed", String(button === tab)));
        preview.scrollIntoView({ block: "nearest" });
        tab.scrollIntoView({ block: "nearest" });
      });
    }
    note.addEventListener("toggle", () => {
      if (note.open) {
        note.scrollIntoView({ block: "start" });
        note.querySelector(".photo-tabs").scrollIntoView({ block: "nearest" });
      }
      chime(note.open ? 659 : 494);
    });
    note.querySelector("summary").addEventListener("keydown", event => {
      const step = arrowStep(event);
      if (!step) return;
      event.preventDefault();
      const adjacent = notes[(index + step + notes.length) % notes.length];
      if (note.open) adjacent.open = true;
      adjacent.querySelector("summary").focus();
    });
  });
}

function renderCertificates({ certificates }) {
  spread.innerHTML = `
    <ul class="book-spread" role="list">
      ${certificates.map(({ issuer, image, title, text, link, action }) => `
        <li class="certificate">
          <a class="certificate-link" href="${link}" target="_blank" rel="noopener">
            <img src="assets/${image}" alt="" width="2112" height="1632">
            <p class="certificate-issuer" dir="ltr" lang="en">${issuer}</p>
            <h3>${title}</h3>
            <p>${text}</p>
            <span class="action">${action} ${icon("ArrowUpRight")}</span>
          </a>
        </li>`).join("")}
    </ul>`;
}

function renderAiLab({ ai }) {
  const promptLabel = t("Sample question", "Exemple de question", "سؤال نموذجي");
  spread.innerHTML = `
    <p class="lab-intro">${t(
      "Watch two demos of Arabic-language assistants.",
      "Découvrez deux démonstrations d’assistants en arabe.",
      "شاهد عرضين لمساعدين يعملان باللغة العربية."
    )}</p>
    <ul class="book-spread" role="list">
      ${ai.map(({ title, prompt, text, video }) => `
        <li class="lab-note">
          <h3 id="${video}-title">${title}</h3>
          <div class="lab-prompt">
            <span>${promptLabel}</span>
            <p><q>${prompt}</q></p>
          </div>
          <video controls playsinline preload="none" poster="assets/work/${video}.webp"
            aria-labelledby="${video}-title" aria-describedby="${video}-description" src="assets/work/${video}.mp4"></video>
          <p id="${video}-description">${text}</p>
        </li>`).join("")}
    </ul>`;
  const players = spread.querySelectorAll("video");
  for (const player of players) {
    player.addEventListener("play", () => {
      for (const other of players) if (other !== player) other.pause();
    });
  }
}

function renderPage() {
  const page = chapter[pageIndex];
  spread.setAttribute("aria-label", page.title);
  const id = dialog.dataset.open;
  const copy = t("Copy email", "Copier l’adresse", "نسخ البريد");
  spread.innerHTML = `
    <div class="visual">${illustration(page)}</div>
    <div class="copy">
      ${page.date ? `<strong dir="auto">${page.date}</strong>` : ""}
      <h3>${page.title}</h3>
      <p>${page.text}</p>
      ${page.note ? `<p>${page.note}</p>` : ""}
      ${page.tags ? `<ul dir="ltr">${page.tags.map(tag => `<li>${tag}</li>`).join("")}</ul>` : ""}
      ${pageLink(page)}
      ${id === "contact" ? `
        <a href="mailto:${email}" class="email" dir="ltr">${email}</a>
        <button class="action copy-email">${icon("Copy")} ${copy}</button>
        <a class="action" href="${github}">${icon("Github")} GitHub</a>` : ""}
    </div>`;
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
  const content = pages();
  const renderCollection = {
    projects: renderProjectCollection,
    certificates: renderCertificates,
    ai: renderAiLab
  }[id];
  const bounds = trigger.getBoundingClientRect();
  dialog.style.setProperty("--from-x", bounds.left + bounds.width / 2 - innerWidth / 2 + "px");
  dialog.style.setProperty("--from-y", bounds.top + bounds.height / 2 - innerHeight / 2 + "px");
  dialog.style.setProperty("--cover", getComputedStyle(trigger).getPropertyValue("--cover"));
  dialog.dataset.open = id;
  spread.setAttribute("aria-live", renderCollection ? "off" : "polite");
  find("#book-name").textContent = title.textContent;
  chapter = content[id];
  pageIndex = 0;
  if (renderCollection) {
    spread.removeAttribute("aria-label");
    find(".pager").hidden = true;
    renderCollection(content);
    spread.scrollTop = 0;
  } else {
    renderPage();
  }
  dialog.showModal();
  chime(523);
}

function turn(step) {
  if (find(".pager").hidden) return;
  const turningFromPage = spread.contains(document.activeElement);
  pageIndex = (pageIndex + step + chapter.length) % chapter.length;
  renderPage();
  if (turningFromPage) spread.focus({ preventScroll: true });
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
  for (const player of spread.querySelectorAll("video")) player.pause();
  spread.replaceChildren();
  chime(392);
});
function arrowStep(event) {
  if (event.altKey || event.metaKey || !["ArrowLeft", "ArrowRight"].includes(event.key)) return 0;
  return (event.key === "ArrowRight") === (document.dir === "ltr") ? 1 : -1;
}

dialog.addEventListener("keydown", event => {
  if (find(".pager").hidden || event.target.closest("video")) return;
  const step = arrowStep(event);
  if (!step) return;
  event.preventDefault();
  turn(step);
});
language.addEventListener("change", () => {
  renderShelf();
  try {
    localStorage.setItem("language", language.value);
  } catch {
    // Keep the selection for this page when storage is unavailable.
  }
});
setupContributions();
renderShelf();
setInterval(updateClock, 1000);
