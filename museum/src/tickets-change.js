const images = [
  "assets/img/tickets.webp",
  "assets/img/welcome_1.webp",
  "assets/img/welcome_2.webp",
  "assets/img/welcome_3.webp",
  "assets/img/welcome_4.webp",
  "assets/img/welcome_5.webp",
];

const imgEl = document.querySelector('.tickets__pic .img');
let index = 0;

function changeImage() {
  imgEl.classList.remove('active');

  setTimeout(() => {
    index = (index + 1) % images.length;
    imgEl.src = images[index];
    imgEl.classList.add('active');
  }, 500);
}

imgEl.classList.add('active');
setInterval(changeImage, 3000);