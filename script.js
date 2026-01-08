const container = document.querySelector('.particles');

for (let i = 0; i < 25; i++) {
  const dot = document.createElement('span');
  dot.className = 'particle';
  dot.style.left = Math.random() * 100 + '%';
  dot.style.animationDuration = 2 + Math.random() * 3 + 's';
  dot.style.animationDelay = Math.random() * 3 + 's';
  container.appendChild(dot);
}
