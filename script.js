// Pixel-art sprites drawn as SVG from text grids, plus a pop-in when they scroll into view.
(() => {
  const SPRITES = {
    controller: {
      pal: { K: "#06041a", V: "#8b6cff", D: "#6a4fe0", W: "#ebe8ff", R: "#ff6f91", G: "#3fbf6f", Y: "#ffc93c" },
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
    coin: {
      pal: { Y: "#ffc93c", W: "#fff3c4", O: "#d99a12" },
      rows: [".YYYY.", "YYWYYO", "YWYYYO", "YWYYYO", "YWYYYO", "YYYYYO", ".OOOO."],
    },
    heart: {
      pal: { R: "#ff6f91", W: "#ffd0dc", D: "#d9466e" },
      rows: [".RR...RR.", "RWRR.RRRR", "RWRRRRRRD", "RRRRRRRRD", ".RRRRRRD.", "..RRRRD..", "...RRD...", "....D...."],
    },
    sword: {
      pal: { W: "#ebe8ff", S: "#a39fcc", Y: "#ffc93c", B: "#9a6a3a" },
      rows: [
        "..........WW",
        ".........WSW",
        "........WSW.",
        ".......WSW..",
        "......WSW...",
        ".....WSW....",
        "..Y.WSW.....",
        "...YSW......",
        "..BYY.......",
        ".BB..Y......",
        "BB..........",
        "B...........",
      ],
    },
    chest: {
      pal: { K: "#3b2412", B: "#9a6a3a", L: "#b98450", Y: "#ffc93c" },
      rows: [
        ".KKKKKKKKKK.",
        "KLLLLLLLLLLK",
        "KBBBBBBBBBBK",
        "KYYYYYYYYYYK",
        "KBBBBYYBBBBK",
        "KBBBBYKBBBBK",
        "KBBBBBBBBBBK",
        "KBBBBBBBBBBK",
        "KKKKKKKKKKKK",
      ],
    },
    potion: {
      pal: { B: "#9a6a3a", W: "#a39fcc", G: "#3fbf6f", L: "#a6f5c1" },
      rows: ["...BB...", "...BB...", "...WW...", "..WGGW..", ".WGGGGW.", "WGGLGGGW", "WGLGGGGW", "WGGGGGGW", ".WGGGGW.", "..WWWW.."],
    },
    slime: {
      pal: { G: "#8b6cff", L: "#b3a0ff", K: "#06041a" },
      rows: ["...GGGG...", ".GGLLGGGG.", "GGLGGGGGGG", "GGKGGGGKGG", "GGKGGGGKGG", "GGGGGGGGGG", "GGGGKKGGGG", ".GGGGGGGG."],
    },
  };

  function toSVG({ pal, rows }) {
    const w = rows[0].length, h = rows.length;
    let rects = "";
    rows.forEach((row, y) => {
      [...row].forEach((ch, x) => {
        if (pal[ch]) rects += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${pal[ch]}"/>`;
      });
    });
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" focusable="false">${rects}</svg>`;
  }

  document.querySelectorAll("[data-sprite]").forEach((el) => {
    const s = SPRITES[el.dataset.sprite];
    if (s) el.innerHTML = toSVG(s);
  });

  const reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.6 });
  reveals.forEach((el) => io.observe(el));
})();
