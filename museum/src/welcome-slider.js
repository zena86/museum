import $ from 'jquery';
import 'slick-carousel';

$(function () {
  const $slider = $('.slider');
  const $current = $('.slider-count .current');
  const $total = $('.slider-count .total');

  $slider.on('init reInit afterChange', function (event, slick, currentSlide) {
    const i = (currentSlide ? currentSlide : 0) + 1;
    $current.text(i.toString().padStart(2, '0'));
    $total.text(slick.slideCount.toString().padStart(2, '0'));
  });

  $('.slider').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    speed: 1000,
    autoplaySpeed: 2000,
    dots: true,
    //arrows: true,
    appendDots: $('.welcome-bullets'),
    customPaging: function (slider, i) {
      return '<button class="welcome-dot"></button>';
    },
    appendArrows: $('.welcome-arrows'),
    prevArrow: `
    <button class="slider-arrow left" aria-label="Left arrow">
      <svg width="30" height="8" viewBox="0 0 30 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.72254 8C3.90173 6.31339 1.99422 5.08262 0 4.30769V3.69231C1.99422 2.89459 3.90173 1.66382 5.72254 0H7.23988C6.37283 1.4359 5.53468 2.52991 4.72543 3.28205H30V4.71795H4.72543C5.53468 5.47009 6.37283 6.5641 7.23988 8H5.72254Z"/>
      </svg>
    </button>`,
    nextArrow: `
    <button class="slider-arrow right" aria-label="Right arrow">
      <svg width="30" height="8" viewBox="0 0 30 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.72254 8C3.90173 6.31339 1.99422 5.08262 0 4.30769V3.69231C1.99422 2.89459 3.90173 1.66382 5.72254 0H7.23988C6.37283 1.4359 5.53468 2.52991 4.72543 3.28205H30V4.71795H4.72543C5.53468 5.47009 6.37283 6.5641 7.23988 8H5.72254Z"/>
      </svg>
    </button>`,
  });
});
