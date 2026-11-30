// Soft, overlapping masks reveal the body and wings from a single raster.
export const revealDuration = 4800;
export const emberFallDuration = 680;
export const emberStartY = 0.54;
export const ashImpactY = 0.92;

function phase(time, start, end) {
  const progress = Math.max(0, Math.min(1, (time - start) / (end - start)));
  return progress * progress * (3 - 2 * progress);
}

export function createPhoenixReveal(canvas, image) {
  const context = canvas.getContext("2d");
  const layer = document.createElement("canvas");
  const mask = layer.getContext("2d");
  if (!context || !mask) return null;

  const { width, height } = canvas;
  context.clearRect(0, 0, width, height);
  layer.width = width;
  layer.height = height;

  // Trace the foreground coals in the source art so the same bed can sit
  // beneath the phoenix at every scale. Coordinates are relative to the raster.
  const ashBed = new Path2D();
  ashBed.moveTo(0, height);
  [
    [0, 0.96], [0.15, 0.952], [0.212, 0.888], [0.244, 0.882],
    [0.284, 0.899], [0.322, 0.885], [0.364, 0.869], [0.386, 0.839],
    [0.407, 0.847], [0.425, 0.879], [0.463, 0.899], [0.497, 0.915],
    [0.526, 0.925], [0.558, 0.905], [0.583, 0.875], [0.608, 0.879],
    [0.642, 0.853], [0.67, 0.84], [0.693, 0.875], [0.722, 0.897],
    [0.748, 0.897], [0.792, 0.928], [0.865, 0.961], [1, 0.968],
  ].forEach(([x, y]) => ashBed.lineTo(x * width, y * height));
  ashBed.lineTo(width, height);
  ashBed.closePath();

  function drawAshBed(heat) {
    context.clearRect(0, 0, width, height);
    context.save();
    context.clip(ashBed);
    context.drawImage(image, 0, 0, width, height);
    context.restore();
    context.globalCompositeOperation = "source-atop";
    context.fillStyle = `rgba(53,49,47,${0.82 * (1 - heat)})`;
    context.fillRect(0, 0, width, height);
    context.globalCompositeOperation = "source-over";
  }

  function ellipse(x, y, radiusX, radiusY, opacity) {
    if (opacity === 0) return;
    mask.save();
    mask.translate(x * width, y * height);
    mask.scale(radiusX * width, radiusY * height);
    const gradient = mask.createRadialGradient(0, 0, 0, 0, 0, 1);
    gradient.addColorStop(0, `rgba(255,255,255,${opacity})`);
    gradient.addColorStop(0.68, `rgba(255,255,255,${opacity})`);
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    mask.fillStyle = gradient;
    mask.fillRect(-1, -1, 2, 2);
    mask.restore();
  }

  const sparks = Array.from({ length: 56 }, () => ({
    angle: Math.random() * Math.PI * 2,
    speed: 0.06 + Math.random() * 0.28,
    life: 0.35 + Math.random() * 1.15,
    radius: 0.65 + Math.random() * 1.8,
  }));

  drawAshBed(0);

  return (elapsed) => {
    if (elapsed < emberFallDuration) return;

    // Run the formation sequence from impact, with all growth anchored to the ashes.
    const time = 3.15 * (elapsed - emberFallDuration) / (revealDuration - emberFallDuration);
    const body = phase(time, 0.19, 1.48);
    const left = phase(time, 0.68, 2.22);
    const right = phase(time, 1.04, 2.65);
    const ashHeat = phase(time, 0, 0.38);

    drawAshBed(ashHeat);
    if (time < 0.72) {
      const glow = phase(time, 0, 0.09) * (1 - phase(time, 0.14, 0.72));
      const x = width * 0.5;
      const y = height * ashImpactY;
      const radius = width * (0.045 + 0.16 * phase(time, 0, 0.72));
      const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, `rgba(255,194,116,${0.8 * glow})`);
      gradient.addColorStop(0.35, `rgba(236,99,37,${0.45 * glow})`);
      gradient.addColorStop(1, "rgba(236,99,37,0)");
      context.fillStyle = gradient;
      context.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
    }

    mask.clearRect(0, 0, width, height);
    ellipse(0.52, 0.67 - 0.19 * body, 0.025 + 0.14 * body, 0.08 + 0.43 * body, body);
    ellipse(0.49 - 0.13 * left, 0.43 - 0.09 * left, 0.025 + 0.43 * left, 0.035 + 0.49 * left, left);
    ellipse(0.55 + 0.13 * right, 0.43 - 0.07 * right, 0.025 + 0.4 * right, 0.035 + 0.43 * right, right);
    mask.fillStyle = `rgba(255,255,255,${phase(time, 2.59, 3.15)})`;
    mask.fillRect(0, 0, width, height);
    mask.globalCompositeOperation = "source-in";
    mask.drawImage(image, 0, 0, width, height);
    mask.globalCompositeOperation = "destination-out";
    mask.fillStyle = "white";
    mask.fill(ashBed);
    mask.globalCompositeOperation = "source-over";

    const growth = 0.035 + 0.965 * phase(time, 0.12, 2.48);
    context.save();
    context.translate(width * 0.5, height * ashImpactY);
    context.scale(growth, growth);
    context.globalAlpha = phase(time, 0.16, 0.62);
    context.drawImage(layer, -width * 0.5, -height * ashImpactY);
    context.restore();

    for (const { angle, speed, life, radius } of sparks) {
      if (time >= life) continue;
      const distance = Math.log1p(time * 4) * speed;
      const x = width * (0.5 + Math.cos(angle) * distance);
      const y = height * (ashImpactY - Math.abs(Math.sin(angle)) * distance - time * 0.095);
      context.fillStyle = `rgba(255,143,70,${0.9 * (1 - time / life)})`;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    }
  };
}
