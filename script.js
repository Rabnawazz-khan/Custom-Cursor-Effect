const cursor = document.querySelector('.cursor');

// Random neon colors
const colors = [
  '#ff007f', '#ffae00', '#00ff99', '#00bfff',
  '#ff00ff', '#39ff14', '#ff4500', '#a020f0'
];

// Function to get random color
function getRandomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}

// Move cursor and create rainbow trail
document.addEventListener('mousemove', (e) => {
  cursor.style.top = `${e.clientY}px`;
  cursor.style.left = `${e.clientX}px`;

  const trail = document.createElement('div');
  trail.classList.add('trail');
  trail.style.top = `${e.clientY}px`;
  trail.style.left = `${e.clientX}px`;

  // Random color glow
  const color = getRandomColor();
  trail.style.background = color;
  trail.style.boxShadow = `0 0 10px ${color}, 0 0 30px ${color}`;

  document.body.appendChild(trail);

  setTimeout(() => {
    trail.remove();
  }, 1000);
});

// Hover effect
const hoverTargets = document.querySelectorAll('button, h1, p');
hoverTargets.forEach((el) => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
});
