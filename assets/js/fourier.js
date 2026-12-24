(() => {
  const canvas = document.querySelector('.mi-fourier canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const slider = document.querySelector('#harmonics');
  const output = document.querySelector('.mi-fourier output');

  // The starting point and cubic Bézier segments of the continuous stroke of “Mei”.
const path=[[-26,190],[43,199,77,153,131,75],[158,38,172,32,158,73],[149,99,116,161,104,181],[130,145,192,60,220,51],[241,44,174,157,186,159],[205,132,281,28,299,38],[311,48,217,180,254,182],[275,184,343,137,342,112],[339,94,283,143,300,163],[315,183,359,146,388,108],[390,106,342,181,383,165],[425,147,453,102,544,105]];

  // Resample at equal distances so the transform follows the length of the pen stroke.
  function sampleStroke(count) {
    const points = [[...path[0], 0]];
    let distance = 0;
    for (const [x1, y1, x2, y2, x3, y3] of path.slice(1)) {
      const [x0, y0] = points.at(-1);
      for (let i = 1; i <= 180; i++) {
        const u = i / 180, v = 1 - u;
        const x = v ** 3 * x0 + 3 * u * v * (v * x1 + u * x2) + u ** 3 * x3;
        const y = v ** 3 * y0 + 3 * u * v * (v * y1 + u * y2) + u ** 3 * y3;
        const [prevX, prevY] = points.at(-1);
        distance += Math.hypot(x - prevX, y - prevY);
        points.push([x, y, distance]);
      }
    }
    let next = 1;
    return Array.from({length: count}, (_, i) => {
      const t = (i + 0.5) * distance / count;
      while (points[next][2] < t) next++;
      const [x, y, d] = points[next - 1];
      const [endX, endY, endD] = points[next];
      const f = (t - d) / (endD - d);
      return [x + (endX - x) * f, y + (endY - y) * f];
    });
  }

  // A Fourier cosine series keeps the two ends of the open curve separate.
  // Cache the partial sums so moving the slider only redraws the canvas.
  function fourierCurves(points, order) {
    const curves = [];
    let curve = points.map(() => [0, 0]);
    for (let k = 0; k <= order; k++) {
      const basis = points.map((_, j) => Math.cos(k * Math.PI * (j + 0.5) / points.length));
      const scale = (k ? 2 : 1) / points.length;
      const ax = points.reduce((sum, [x], j) => sum + x * basis[j], 0) * scale;
      const ay = points.reduce((sum, [, y], j) => sum + y * basis[j], 0) * scale;
      curve = curve.map(([x, y], j) => [x + ax * basis[j], y + ay * basis[j]]);
      curves.push(curve);
    }
    return curves;
  }

  const curves = fourierCurves(sampleStroke(720), Number(slider.max));
  function draw() {
    const order = Number(slider.value);
    output.value = String(order);
    const dark = document.documentElement.dataset.skin === 'dark';
    const rgb = dark ? '230,230,236' : '36,36,45';
    const ink = dark ? '#f0f0f3' : '#1b1b20';
    ctx.save();
    ctx.scale(canvas.width / 520, canvas.height / 260);
    ctx.clearRect(0, 0, 520, 260);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (let n = 0; n < 48; n++) {
      const t = n / 47;
      ctx.beginPath();
      for (let x = 0; x <= 520; x += 2) {
        const y = 140 + 42 * Math.sin(x/92 + 0.35 + 2.6*t) + 14 * Math.sin(x/51 + 2.5*t)
          - Math.sin(x/70 - 0.6) * t * 28 + t * 82;
        ctx.lineTo(x, y);
      }
      ctx.lineWidth = 0.85;
      ctx.strokeStyle = 'rgba(' + rgb + ',' + (0.04 + (1-t)*0.14) + ')';
      ctx.stroke();
    }
    for (let n = 16; n >= 0; n--) {
      const t = n / 16;
      const curve = curves[Math.max(1, Math.round(order * (1 - 0.82 * t)))];
      ctx.beginPath();
      for (const [x, y] of curve) ctx.lineTo(x - 7*t, y + 5 + 36*t);
      ctx.lineWidth = n ? 0.86 : 3.4;
      ctx.strokeStyle = n ? 'rgba(' + rgb + ',' + (0.065 + (1-t)*0.18) + ')' : ink;
      ctx.stroke();
    }
    if (order > 7) {
      ctx.globalAlpha = Math.min(1, (order - 7) / 11);
      ctx.beginPath();
      ctx.ellipse(408, 81, 4.2, 7.6, 0.6, 0, Math.PI * 2);
      ctx.fillStyle = ink;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    const fade = ctx.createLinearGradient(0, 0, 520, 0);
    fade.addColorStop(0, 'transparent');
    fade.addColorStop(0.16, '#000');
    fade.addColorStop(0.87, '#000');
    fade.addColorStop(1, 'transparent');
    ctx.globalCompositeOperation = 'destination-in';
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, 520, 260);
    ctx.restore();
  }

  draw();
  document.querySelector('.mi-fourier .fallback').hidden = true;
  canvas.hidden = false;
  slider.parentElement.hidden = false;
  slider.addEventListener('input', draw);
  document.addEventListener('themechange', draw);
})();
