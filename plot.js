import { t } from "./content.js";

const circles = [[33, 54], [106, 64], [74, 96], [44, 150], [98, 175], [124, 120], [147, 49], [129, 215]];
const squares = [[205, 103], [263, 47], [217, 56], [244, 168], [282, 205], [195, 190], [295, 109], [153, 155]];
const samples = [...circles, ...squares].map(([x, y], i) => ({ x, y, circle: i < circles.length }));

export function mountPlot(container) {
  const move = t("Move the star with the arrow keys", "Déplacez l’étoile avec les flèches", "حرّك النجمة بالأسهم");
  container.innerHTML = `
    <div class="experiment">
      <svg class="plot" viewBox="0 0 320 240" tabindex="0" role="application" aria-label="${move}"></svg>
      <label dir="ltr"><span>k = 3</span><input type="range" min="1" max="9" step="2" value="3" aria-label="${t("Neighbors", "Voisins", "الجيران")}"></label>
      <output></output>
    </div>`;
  const plot = container.querySelector(".plot");
  const slider = container.querySelector("input");
  const output = container.querySelector("output");
  let x = 163;
  let y = 115;

  function draw() {
    const k = Number(slider.value);
    container.querySelector("label span").textContent = "k = " + k;
    const distance = point => Math.hypot(point.x - x, point.y - y);
    const nearest = [...samples].sort((a, b) => distance(a) - distance(b)).slice(0, k);
    const votes = nearest.filter(point => point.circle).length;
    const winner = votes > k / 2 ? t("Circle", "Cercle", "دائرة") : t("Square", "Carré", "مربع");
    const tally = document.createElement("bdi");
    tally.dir = "ltr";
    tally.textContent = Math.max(votes, k - votes) + " / " + k;
    output.replaceChildren(winner + " · ", tally);
    plot.innerHTML = nearest.map(p => `<line x1="${x}" y1="${y}" x2="${p.x}" y2="${p.y}" stroke-dasharray="4 4"/>`).join("")
      + samples.map(p => p.circle
        ? `<circle cx="${p.x}" cy="${p.y}" r="8" fill="#62c8ff"/>`
        : `<rect x="${p.x - 7}" y="${p.y - 7}" width="14" height="14" fill="#ff8971"/>`).join("")
      + `<path transform="translate(${x} ${y})" d="M0 -13 4 -5 13 -4 6 3 8 12 0 7 -8 12 -6 3 -13 -4 -4 -5Z" fill="#ffcd32"/>`;
  }

  function moveTo(nextX, nextY) {
    x = Math.max(14, Math.min(306, nextX));
    y = Math.max(14, Math.min(226, nextY));
    draw();
  }

  plot.addEventListener("click", event => {
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(plot.getScreenCTM().inverse());
    moveTo(point.x, point.y);
  });
  plot.addEventListener("keydown", event => {
    const step = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[event.key];
    if (!step) return;
    event.preventDefault();
    moveTo(x + step[0], y + step[1]);
  });
  slider.addEventListener("input", draw);
  draw();
}
