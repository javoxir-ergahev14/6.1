// Tasodifiy rang generatori
function randomColor() {
  const hue = Math.floor(Math.random() * 360);
  const sat = 50 + Math.floor(Math.random() * 40); // 50–90%
  const lig = 40 + Math.floor(Math.random() * 30); // 40–70%
  return `hsl(${hue}, ${sat}%, ${lig}%)`;
}
 
const btn = document.getElementById('btn-create');
const container = document.getElementById('container');
 
btn.addEventListener('click', function () {
  const square = document.createElement('div');
  square.classList.add('square');
  square.style.backgroundColor = randomColor();
 
  // Har safar yangi animatsiya ishlashi uchun animation-delay 0 da reset
  square.style.animationDelay = '0s';
 
  container.appendChild(square);
});
 