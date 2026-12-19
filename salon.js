const menu = document.querySelector('.menu');
const links = document.querySelector('.links');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? '×' : '☰';
  links.classList.toggle('open', open);
}
menu.onclick = () => setMenu(!links.classList.contains('open'));
links.onclick = () => setMenu(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') setMenu(false);
});

const scene = document.querySelector('.scene');
const scenes = [
  ['cut','Стрижка ножницами'],
  ['shave','Уход за бородой'],
  ['detail','Оформление висков'],
  ['chair','Кресло барбера']
];
let current = scenes.findIndex(([file]) => scene.src.endsWith(file + '.webp'));
for (const control of document.querySelectorAll('[data-shift]')) {
  control.onclick = () => {
    current = (current + Number(control.dataset.shift) + scenes.length) % scenes.length;
    const [file, description] = scenes[current];
    scene.src = '' + file + '.webp';
    scene.alt = description;
  };
}
