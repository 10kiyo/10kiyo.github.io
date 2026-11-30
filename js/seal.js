function buildStarburstSeal() {
  const polygon = document.getElementById("starburstPolygon");
  if (!polygon || polygon.dataset.built === "true") return;

  const cx = 60,
    cy = 60,
    pointsCount = 22,
    outerR = 58,
    innerR = 47;
  const coords = [];

  for (let i = 0; i < pointsCount * 2; i++) {
    const angle = (i * Math.PI) / pointsCount - Math.PI / 2;
    const radius = i % 2 === 0 ? outerR : innerR;
    coords.push(
      `${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`,
    );
  }

  polygon.setAttribute("points", coords.join(" "));
  polygon.dataset.built = "true";
}

buildStarburstSeal();
document.addEventListener("DOMContentLoaded", buildStarburstSeal);
document.addEventListener("partials:loaded", buildStarburstSeal);
