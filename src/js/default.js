const canvas = document.querySelector('#background');
const context = canvas.getContext('2d');
const colors = ['#EA3348', '#ED8032', '#9959A5', '#FFE734', '#8ACFCB', '#1E88E5', '#283593'];

const shapes = Array.from({ length: 75 }, () => {
  const size = 5 + Math.floor(Math.random() * 5);
  const path = new Path2D();
  if (Math.random() < 0.5) {
    path.arc(0, 0, size, 0, 2 * Math.PI);
  } else {
    const height = size * Math.sqrt(3) / 2;
    path.moveTo(size, 0);
    path.lineTo(-size / 2, height);
    path.lineTo(-size / 2, -height);
    path.closePath();
  }
  return {
    path,
    filled: Math.random() < 0.5,
    color: colors[Math.floor(Math.random() * colors.length)],
    x: Math.random(),
    y: Math.random(),
    vx: Math.random() * 0.5 - 0.25,
    vy: Math.random() * -0.5,
    angle: 0,
    spin: Math.random() * Math.PI / 60,
  };
});

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let visible = false;
let frame;
let previous;
let width, height;
let pointerX = 0, pointerY = 0;

function draw(time) {
  const step = previous === undefined ? 0 : Math.min(3, (time - previous) / 16.67);
  previous = time;
  context.clearRect(0, 0, width, height);
  const count = Math.min(shapes.length, Math.ceil(width * height / 11000));
  for (const shape of shapes.slice(0, count)) {
    shape.x = (shape.x + 1 + shape.vx * step / width) % 1;
    shape.y = (shape.y + 1 + shape.vy * step / height) % 1;
    shape.angle += shape.spin * step;
    const x = shape.x * (width + 20) - 10;
    const y = shape.y * (height + 20) - 10;
    const distance = Math.hypot((x - width / 2) / Math.min(width * .48, 320), (y - height / 2) / 185);
    context.save();
    context.globalAlpha = Math.max(0, Math.min(.88, (distance - .8) * 2));
    context.translate(x + pointerX * shape.vx * 80, y + pointerY * shape.vy * 40);
    context.rotate(shape.angle);
    context.fillStyle = context.strokeStyle = shape.color;
    if (shape.filled) context.fill(shape.path);
    else context.stroke(shape.path);
    context.restore();
  }
  if (visible && !reduced.matches) frame = requestAnimationFrame(draw);
}

function refresh() {
  cancelAnimationFrame(frame);
  previous = undefined;
  if (reduced.matches) pointerX = pointerY = 0;
  if (width && height) draw(performance.now());
}

new ResizeObserver(() => {
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  const scale = Math.min(devicePixelRatio, 2);
  canvas.width = width * scale;
  canvas.height = height * scale;
  context.scale(scale, scale);
  context.lineWidth = 2;
  refresh();
}).observe(canvas);

new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  refresh();
}).observe(canvas);

canvas.parentElement.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || reduced.matches) return;
  const rect = canvas.getBoundingClientRect();
  pointerX = (event.clientX - rect.left) / width - .5;
  pointerY = (event.clientY - rect.top) / height - .5;
});
reduced.addEventListener('change', refresh);
