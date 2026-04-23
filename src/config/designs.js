const DEFAULT_SIZE = 512;

const makeCanvas = (size) => {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  return c;
};

const drawStarAt = (ctx, cx, cy, r) => {
  const spikes = 5;
  const inner = r * 0.45;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const rad = i % 2 === 0 ? r : inner;
    const a = (Math.PI / spikes) * i - Math.PI / 2;
    const x = cx + Math.cos(a) * rad;
    const y = cy + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
};

const PATTERN_FNS = {
  none: (ctx, { bg }, size) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
  },
  stripes: (ctx, { bg, fg, scale }, size) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = fg;
    const h = size / (scale * 2);
    for (let i = 0; i < scale; i++) {
      ctx.fillRect(0, i * h * 2, size, h);
    }
  },
  dots: (ctx, { bg, fg, scale }, size) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = fg;
    const step = size / scale;
    for (let y = step / 2; y < size; y += step) {
      for (let x = step / 2; x < size; x += step) {
        ctx.beginPath();
        ctx.arc(x, y, step / 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  },
  checker: (ctx, { bg, fg, scale }, size) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = fg;
    const s = size / scale;
    for (let r = 0; r < scale; r++) {
      for (let c = 0; c < scale; c++) {
        if ((r + c) % 2 === 0) ctx.fillRect(c * s, r * s, s, s);
      }
    }
  },
  grid: (ctx, { bg, fg, scale }, size) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = fg;
    ctx.lineWidth = Math.max(2, size / (scale * 14));
    const step = size / scale;
    for (let i = 0; i <= scale; i++) {
      ctx.beginPath();
      ctx.moveTo(i * step, 0);
      ctx.lineTo(i * step, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * step);
      ctx.lineTo(size, i * step);
      ctx.stroke();
    }
  },
  stars: (ctx, { bg, fg, scale }, size) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = fg;
    const step = size / scale;
    for (let r = 0; r < scale; r++) {
      for (let c = 0; c < scale; c++) {
        drawStarAt(ctx, c * step + step / 2, r * step + step / 2, step / 3);
      }
    }
  },
  zigzag: (ctx, { bg, fg, scale }, size) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = fg;
    ctx.lineWidth = Math.max(3, size / (scale * 10));
    const step = size / scale;
    const amp = step / 2;
    for (let y = step; y < size + step; y += step * 2) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      let up = true;
      for (let x = 0; x <= size; x += step) {
        ctx.lineTo(x, up ? y - amp : y + amp);
        up = !up;
      }
      ctx.stroke();
    }
  },
};

export function renderPatternDataUrl(id, opts, size = DEFAULT_SIZE) {
  const fn = PATTERN_FNS[id];
  if (!fn) return null;
  const c = makeCanvas(size);
  const ctx = c.getContext("2d");
  fn(ctx, opts, size);
  return c.toDataURL("image/png");
}

export function paintPatternOnCanvas(canvas, id, opts) {
  const fn = PATTERN_FNS[id];
  if (!fn) return;
  const ctx = canvas.getContext("2d");
  fn(ctx, opts, canvas.width);
}

export const PATTERNS = [
  { id: "none", label: "None" },
  { id: "stripes", label: "Stripes" },
  { id: "dots", label: "Dots" },
  { id: "checker", label: "Checker" },
  { id: "grid", label: "Grid" },
  { id: "stars", label: "Stars" },
  { id: "zigzag", label: "Zigzag" },
];

export const DEFAULT_PATTERN_OPTS = {
  bg: "#ffffff",
  fg: "#E63946",
  scale: 6,
};
