/**
 * Sample canvas alpha to estimate erased coverage of the foil layer.
 * Uses a step grid to avoid full-resolution scans on every move.
 */
export function sampleErasedRatio(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  step: number,
): number {
  if (width <= 0 || height <= 0) return 0;
  const s = Math.max(1, Math.floor(step));
  let total = 0;
  let cleared = 0;

  try {
    const data = ctx.getImageData(0, 0, width, height).data;
    for (let y = 0; y < height; y += s) {
      for (let x = 0; x < width; x += s) {
        const i = (y * width + x) * 4 + 3;
        total += 1;
        if (data[i]! < 28) cleared += 1;
      }
    }
  } catch {
    return 0;
  }

  return total === 0 ? 0 : cleared / total;
}

/** Paint antique-gold foil fill into a canvas context. */
export function paintGoldFoil(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
) {
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, "#c9a46c");
  grad.addColorStop(0.28, "#e8d5a8");
  grad.addColorStop(0.52, "#b8894a");
  grad.addColorStop(0.78, "#dcc48a");
  grad.addColorStop(1, "#a8743a");
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Fine grain via opaque speckles (never replace foil alpha with putImageData)
  ctx.save();
  ctx.globalAlpha = 0.08;
  for (let i = 0; i < Math.floor((width * height) / 28); i += 1) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const n = 180 + Math.random() * 60;
    ctx.fillStyle = `rgb(${n},${n * 0.92},${n * 0.7})`;
    ctx.fillRect(x, y, 1.2, 1.2);
  }
  ctx.restore();

  // Soft champagne highlight band
  const shine = ctx.createLinearGradient(0, 0, width * 0.35, height);
  shine.addColorStop(0, "rgba(255,248,230,0.28)");
  shine.addColorStop(0.45, "rgba(255,248,230,0)");
  shine.addColorStop(1, "rgba(120,80,30,0.12)");
  ctx.fillStyle = shine;
  ctx.fillRect(0, 0, width, height);
}
