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
