// Draws the small pixel-art controller logo from a text grid.
(() => {
  const SPRITES = {
    controller: {
      pal: { K: "#0e0d17", V: "#9b87ff", D: "#7c63ff", W: "#ecebf3", R: "#ff6f91", G: "#4cc38a", Y: "#f5c04a" },
      rows: [
        "...KKKKKKKKKK...",
        ".KKVVVVVVVVVVKK.",
        "KVVVVVVVVVVVVVVK",
        "KVVWVVVVVVVVRVVK",
        "KVWWWVVDDVVRVGVK",
        "KVVWVVVVVVVVYVVK",
        "KVVVVVKKKKVVVVVK",
        "KDVVVK....KVVVDK",
        ".KDDK......KDDK.",
        "..KK........KK..",
      ],
    },
  };

  const toSVG = ({ pal, rows }) => {
    let rects = "";
    rows.forEach((row, y) => [...row].forEach((ch, x) => {
      if (pal[ch]) rects += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${pal[ch]}"/>`;
    }));
    return `<svg viewBox="0 0 ${rows[0].length} ${rows.length}" xmlns="http://www.w3.org/2000/svg" focusable="false">${rects}</svg>`;
  };

  document.querySelectorAll("[data-sprite]").forEach((el) => {
    const s = SPRITES[el.dataset.sprite];
    if (s) el.innerHTML = toSVG(s);
  });
})();

// Grid background that lights up around the cursor (eases toward the pointer).
(() => {
  const grid = document.querySelector(".grid-bg");
  if (!grid || !matchMedia("(pointer: fine)").matches) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let tx = innerWidth / 2, ty = innerHeight / 3, x = tx, y = ty, raf = 0;

  const tick = () => {
    x += (tx - x) * (still ? 1 : 0.18);
    y += (ty - y) * (still ? 1 : 0.18);
    grid.style.setProperty("--mx", x + "px");
    grid.style.setProperty("--my", y + "px");
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
  };

  addEventListener("pointermove", (e) => {
    tx = e.clientX; ty = e.clientY;
    grid.style.setProperty("--glow", 1);
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });
  document.addEventListener("pointerleave", () => grid.style.setProperty("--glow", 0));
})();
