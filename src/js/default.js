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
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: Math.random() * 0.5 - 0.25,
    vy: Math.random() * -0.5,
    angle: 0,
    spin: Math.random() * Math.PI / 60,
  };
});

context.lineWidth = 2;
context.globalAlpha = 0;
function draw() {
  const width = canvas.width + 20;
  const height = canvas.height + 20;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.globalAlpha = Math.min(1, context.globalAlpha + 0.01);
  for (const shape of shapes) {
    shape.x = (shape.x + 10 + shape.vx + width) % width - 10;
    shape.y = (shape.y + 10 + shape.vy + height) % height - 10;
    shape.angle += shape.spin;
    context.save();
    context.translate(shape.x, shape.y);
    context.rotate(shape.angle);
    context.fillStyle = context.strokeStyle = shape.color;
    if (shape.filled) context.fill(shape.path);
    else context.stroke(shape.path);
    context.restore();
  }
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
