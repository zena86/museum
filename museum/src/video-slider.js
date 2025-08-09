import $ from "jquery";
import "slick-carousel";

$(function () {
  $(".slider-for").slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    fade: true,
    asNavFor: ".slider-nav",
    draggable: false,
    swipe: false,
    touchMove: false,
  });

  $(".slider-nav").slick({
    draggable: false,
    swipe: false,
    touchMove: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    asNavFor: ".slider-for",
    dots: true,
    centerMode: false,
    focusOnSelect: true,
    customPaging: function (slider, i) {
      return '<button class="video-dot"></button>';
    },
    appendArrows: $(".video-arrows"),
    prevArrow: `
  <button class="video__arrow left" aria-label="Left">
    <svg width="10" height="12" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M5.4777 0.219168C5.87773 0.564178 5.94259 1.19347 5.62256 1.62473L2.37578 6.00004L5.62256 10.3753C5.94259 10.8066 5.87773 11.4359 5.4777 11.7809C5.07766 12.1259 4.49394 12.056 4.17391 11.6247L0 6.00004L4.17391 0.375342C4.49394 -0.0559202 5.07766 -0.125842 5.4777 0.219168ZM9.65184 0.219168C10.0519 0.564178 10.1167 1.19347 9.7967 1.62473L6.54992 6.00004L9.7967 10.3753C10.1167 10.8066 10.0519 11.4359 9.65184 11.7809C9.2518 12.1259 8.66808 12.056 8.34805 11.6247L4.17414 6.00004L8.34805 0.375342C8.66808 -0.0559202 9.2518 -0.125842 9.65184 0.219168Z"/>
    </svg>
  </button>`,
    nextArrow: `
  <button class="video__arrow right" aria-label="Right">
    <svg width="10" height="12" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M5.4777 0.219168C5.87773 0.564178 5.94259 1.19347 5.62256 1.62473L2.37578 6.00004L5.62256 10.3753C5.94259 10.8066 5.87773 11.4359 5.4777 11.7809C5.07766 12.1259 4.49394 12.056 4.17391 11.6247L0 6.00004L4.17391 0.375342C4.49394 -0.0559202 5.07766 -0.125842 5.4777 0.219168ZM9.65184 0.219168C10.0519 0.564178 10.1167 1.19347 9.7967 1.62473L6.54992 6.00004L9.7967 10.3753C10.1167 10.8066 10.0519 11.4359 9.65184 11.7809C9.2518 12.1259 8.66808 12.056 8.34805 11.6247L4.17414 6.00004L8.34805 0.375342C8.66808 -0.0559202 9.2518 -0.125842 9.65184 0.219168Z"/>
    </svg>
  </button>`,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  });
});

let players = [];
let playersReady = [];

$(".slider-for").on(
  "beforeChange",
  function (event, slick, currentSlide, nextSlide) {
    const currentSlideElement = slick.$slides.get(currentSlide);
    const videos = currentSlideElement.querySelectorAll("video");

    videos.forEach((video) => {
      if (!video.paused) {
        video.pause();
      }
    });

    players.forEach((player, i) => {
      if (
        player &&
        playersReady[i] &&
        typeof player.pauseVideo === "function"
      ) {
        player.pauseVideo();
      }
    });
  }
);

$(".slider-nav").on(
  "beforeChange",
  function (event, slick, currentSlide, nextSlide) {
    const currentSlideElement = $(slick.$slides[currentSlide]);
    const iframe = currentSlideElement.find("iframe.youtube-player").get(0);

    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.postMessage(
        JSON.stringify({
          event: "command",
          func: "pauseVideo",
          args: [],
        }),
        "*"
      );
    }

    players.forEach((player, i) => {
      if (
        player &&
        playersReady[i] &&
        typeof player.pauseVideo === "function"
      ) {
        player.pauseVideo();
      }
    });

    // const currentVideoElement = slick.$slides.get(currentSlide);
    // const videos = currentSlideElement.querySelectorAll("video");

    // videos.forEach((video) => {
    //   if (!video.paused) {
    //     video.pause();
    //   }
    // });
  }
);

window.onYouTubeIframeAPIReady = function () {
  $(".youtube-player").each((index, iframe) => {
    playersReady[index] = false;
    players[index] = new YT.Player(iframe, {
      events: {
        onReady: function (event) {
          playersReady[index] = true;
        },
        onStateChange: onPlayerStateChange,
      },
    });
  });
};

function onPlayerStateChange(event) {
  const player = event.target;
  const playerIndex = players.findIndex((p) => p === player);

  if (event.data === YT.PlayerState.PLAYING) {
    players.forEach((p, index) => {
      if (
        p &&
        typeof p.getPlayerState === "function" &&
        index !== playerIndex
      ) {
        if (p.getPlayerState() === YT.PlayerState.PLAYING) {
          p.pauseVideo();
        }
      }
    });

    $("video").each((i, video) => {
      if (!video.paused) {
        video.pause();
      }
    });
  }
}

$("video").on("play", function () {
  $("video")
    .not(this)
    .each((i, video) => {
      if (!video.paused) video.pause();
    });

  players.forEach((player, i) => {
    if (player && playersReady[i] && typeof player.pauseVideo === "function") {
      player.pauseVideo();
    }
  });
});

(function loadYouTubeAPI() {
  if (window.YT && window.YT.Player) {
    window.onYouTubeIframeAPIReady();
  } else {
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  }
})();
