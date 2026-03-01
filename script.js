const PEOPLE = [
  {
    name: "isabela",
    day: 12,
    specialWord: "magia",
    message: "Eres pura magia en nuestras vidas. Que este día esté lleno de todo lo que te hace brillar. Te queremos muchísimo.",
  },
  {
    name: "juan",
    day: 20,
    specialWord: "aventura",
    message: "Que este año sea la mejor aventura de todas. Cada momento contigo es una historia que vale la pena contar. Feliz día.",
  },
];

document.getElementById('openBtn').addEventListener('click', () => {
  const name = document.getElementById('inp-name').value.toLowerCase().trim();
  const day  = Number(document.getElementById('inp-day').value);
  const word = document.getElementById('inp-word').value.toLowerCase().trim();
  const err  = document.getElementById('errorMsg');

  err.textContent = '';

  if (!name || !day || !word) {
    err.textContent = 'completa todos los campos para continuar.';
    return;
  }

  const found = PEOPLE.find(p =>
    p.name === name && p.day === day && p.specialWord === word
  );

  if (!found) {
    err.textContent = 'no encontramos ninguna sorpresa con esos datos.';
    return;
  }

  document.getElementById('letterRecipient').textContent = found.name;
  document.getElementById('letterMsg').textContent = found.message;
  document.getElementById('stage').classList.add('opened');

  spawnConfetti();
});

function spawnConfetti() {
  const colors = ['#918450', '#b8a96a', '#4F5165', '#d4c8a0', '#474044', '#c0b080'];
  for (let i = 0; i < 45; i++) {
    const el = document.createElement('div');
    el.className = 'conf';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.background = colors[i % colors.length];
    el.style.setProperty('--dur', (2.2 + Math.random() * 1.8) + 's');
    el.style.setProperty('--delay', (Math.random() * 1.0) + 's');
    document.body.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }
}