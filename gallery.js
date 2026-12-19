const photos = [
  ['photo9.jpg', 'Оформление бороды'],
  ['photo1.jpg', 'Стрижка у зеркала'],
  ['photo3.jpg', 'Мастер за работой'],
  ['photo6.jpg', 'Мужская стрижка'],
  ['photo8.jpg', 'Рабочие места в зале'],
  ['photo4.jpg', 'Детская стрижка']
];

const strip = document.querySelector('.work-strip');
const track = document.createElement('div');
track.className = 'work-track';
const group = document.createElement('div');
group.className = 'work-photos';
for (const [src, description] of photos) {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', 'Увеличить фото — ' + description);
  const image = new Image();
  image.src = src;
  image.alt = description;
  button.append(image);
  group.append(button);
}
const repeat = group.cloneNode(true);
repeat.setAttribute('aria-hidden', 'true');
for (const button of repeat.children) button.tabIndex = -1;
track.append(group, repeat);
strip.append(track);
track.style.animationDuration = photos.length * 9 + 's';

const viewer = document.createElement('dialog');
viewer.className = 'work-viewer';
const full = new Image();
const closeButton = document.createElement('button');
closeButton.type = 'button';
closeButton.textContent = '×';
closeButton.setAttribute('aria-label', 'Закрыть фото');
viewer.append(full, closeButton);
document.body.append(viewer);
track.addEventListener('click', event => {
  const image = event.target.closest('button')?.querySelector('img');
  if (!image) return;
  full.src = image.src;
  full.alt = image.alt;
  viewer.setAttribute('aria-label', image.alt);
  viewer.showModal();
});
viewer.addEventListener('click', event => {
  if (event.target !== full) viewer.close();
});
