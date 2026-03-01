const PEOPLE = [
  {
    name: "isabela",
    day: 11,
    specialWord: "decidida",
    message: "feliz cumpleaños isa, espero que tengas un gran dia, eres una gran persona creo que todos los que tenemos la suerte de conocerte sabemos que eres grande, alguien que siempre va a lograr lo que se propone y que siempre logra lo que quiere a pesar de las dificultades, todos deberian tener la suerte de conocerte y poder disfrutar de tu amistad, abrazotes.",
  },
  {
    name: "sofia",
    day: 13,
    specialWord: "fuerte",
    message: "sof, aveces me pregunto que buen acto hice en mi vida para merecer tu amistad, eres una persona que llena de luz a todos los que te rodean, te mereces todo lo bueno que te pase en la vida y cariño de todos los que te queremos, espero que sigamos sumando mas años de amistad, te quiero mucho, feliz cumple.",
  },
  {
    name: "camila",
    day: 11,
    specialWord: "animales",
    message: "zozo, feliz cumple con retrazo, apenas se me ocurrio est",
  }
];
//mejor esto dejarlo en una base de datos a futuro, creo que los datos son algo sensibles.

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