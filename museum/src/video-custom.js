const supportsVideo = !!document.createElement("video").canPlayType;

if (supportsVideo) {
  document.addEventListener("DOMContentLoaded", () => {
    const containers = document.querySelectorAll(".video-container");

    containers.forEach((videoContainer) => {
      const video = videoContainer.querySelector(".custom-video");
      const videoControls = videoContainer.querySelector(".custom-controlls");

      let isSeeking = false;

      if (!video || !videoControls) return;

      video.controls = false;
      videoControls.style.display = "flex";

      const bigStart = videoContainer.querySelector(".big-start");
      const playPause = videoContainer.querySelector(".play-pause");
      const playIcon = playPause.querySelector(".play-icon");
      const pauseIcon = playPause.querySelector(".pause-icon");
      const progress = videoContainer.querySelector(".progress-range");
      const mute = videoContainer.querySelector(".volume");
      const iconSoundOn = mute.querySelector(".icon-sound-on");
      const iconSoundOff = mute.querySelector(".icon-sound-off");
      const volumeRange = videoContainer.querySelector(".volume-range");
      const fullscreen = videoContainer.querySelector(".fullscreen");
      const iconFullscreenEnter = fullscreen.querySelector(".icon-fullscreen-enter");
      const iconFullscreenExit = fullscreen.querySelector(".icon-fullscreen-exit");

      function togglePlayPause() {
        if (video.paused || video.ended) {
          video.play();
        } else {
          video.pause();
        }
      }

      function updatePlayPauseUI() {
        if (video.paused || video.ended) {
          playIcon.style.display = "block";
          pauseIcon.style.display = "none";
          bigStart.style.display = "block";
        } else {
          playIcon.style.display = "none";
          pauseIcon.style.display = "block";
          bigStart.style.display = "none";
        }
      }

      playPause.addEventListener("click", togglePlayPause);
      bigStart.addEventListener("click", togglePlayPause);
      video.addEventListener("click", togglePlayPause);
      video.addEventListener("play", updatePlayPauseUI);
      video.addEventListener("pause", updatePlayPauseUI);
      video.addEventListener("ended", updatePlayPauseUI);
      updatePlayPauseUI();

      video.addEventListener("timeupdate", () => {
        if (isSeeking) return;

        const percent = (video.currentTime / video.duration) * 100;
        progress.value = percent;
        progress.setAttribute("style", `--progress-percent: ${percent}%`);
      });

      progress.addEventListener("click", (e) => {
        const rect = progress.getBoundingClientRect();
        const thumb = window.getComputedStyle(video).getPropertyValue('--thumb');
        const thumbSize = Number.parseInt(thumb);
        const percent1 = (e.clientX - rect.left) / rect.width;
        const correctedX = (percent1 * 2 - 1) * thumbSize / 2;
        const percent2 = (e.clientX + correctedX - rect.left) / rect.width;
        const timePosition = video.duration * percent2;
        video.currentTime = timePosition;
      });

      mute.addEventListener("click", () => {
        video.muted = !video.muted;
        if (video.muted) {
          video.volume = 0;
          volumeRange.value = 0;
        } else {
          video.volume = 0.5;
          volumeRange.value = 50;
        }
        volumeRange.setAttribute("style", `--loud-percent: ${volumeRange.value}%`);
        updateMuteUI();
      });

      function updateMuteUI() {
        iconSoundOn.style.display = video.muted ? "none" : "block";
        iconSoundOff.style.display = video.muted ? "block" : "none";
      }

      volumeRange.addEventListener("input", (e) => {
        video.volume = e.target.value / 100;
        video.muted = e.target.value < 0.01;
        updateMuteUI();
        volumeRange.setAttribute("style", `--loud-percent: ${e.target.value}%`);
      });

      function updateFullscreenUI() {
        if (document.fullscreenElement) {
          iconFullscreenEnter.style.display = "none";
          iconFullscreenExit.style.display = "block";
        } else {
          iconFullscreenEnter.style.display = "block";
          iconFullscreenExit.style.display = "none";
        }
      }

      fullscreen.addEventListener("click", () => {
        handleFullscreen();
        updateFullscreenUI();
      });

      function handleFullscreen() {
        if (document.fullscreenElement !== null) {
          document.exitFullscreen();
          setFullscreenData(false);
        } else {
          videoContainer.requestFullscreen();
          setFullscreenData(true);
        }
      }

      function setFullscreenData(state) {
        videoContainer.setAttribute("data-fullscreen", !!state);
      }

      document.addEventListener("fullscreenchange", () => {
        setFullscreenData(!!document.fullscreenElement);
        updateFullscreenUI();
      });

      progress.addEventListener("mousedown", () => {
        isSeeking = true;
      });

      document.addEventListener("mouseup", () => {
        if (isSeeking) {
          isSeeking = false;
        }
      });
    });
  });
}

// const supportsVideo = !!document.createElement("video").canPlayType;

// if (supportsVideo) {
//   document.addEventListener("DOMContentLoaded", () => {
//     const videoContainer = document.querySelector(".video-container");
//     const video = document.querySelector(".custom-video");
//     const videoControls = document.querySelector(".custom-controlls");

//     video.controls = false;
//     videoControls.style.display = "flex";

//     const bigStart = document.querySelector(".big-start");
//     const playPause = document.querySelector(".play-pause");
//     const playIcon = playPause.querySelector(".play-icon");
//     const pauseIcon = playPause.querySelector(".pause-icon");
//     const progress = document.querySelector(".progress-range");
//     const mute = document.querySelector(".volume");
//     const iconSoundOn = mute.querySelector(".icon-sound-on");
//     const iconSoundOff = mute.querySelector(".icon-sound-off");
//     const volumeRange = document.querySelector(".volume-range");
//     const fullscreen = document.querySelector(".fullscreen");

//     function togglePlayPause() {
//       if (video.paused || video.ended) {
//         video.play();
//       } else {
//         video.pause();
//       }
//     }

//     function updatePlayPauseUI() {
//       if (video.paused || video.ended) {
//         if (playIcon) playIcon.style.display = "block";
//         if (pauseIcon) pauseIcon.style.display = "none";
//         bigStart.style.display = "block";
//       } else {
//         if (playIcon) playIcon.style.display = "none";
//         if (pauseIcon) pauseIcon.style.display = "block";
//         bigStart.style.display = "none";
//       }
//     }

//     playPause.addEventListener("click", togglePlayPause);
//     bigStart.addEventListener("click", togglePlayPause);
//     video.addEventListener("click", togglePlayPause);

//     video.addEventListener("play", updatePlayPauseUI);
//     video.addEventListener("pause", updatePlayPauseUI);
//     video.addEventListener("ended", updatePlayPauseUI);
//     updatePlayPauseUI();

//     video.addEventListener("timeupdate", () => {
//       const percent = (video.currentTime / video.duration) * 100;
//       progress.value = percent;
//       updateProgressFill(percent);
//     });

//     function updateProgressFill(percent) {
//       progress.setAttribute("style", `--progress-percent: ${percent}%`);
//     }

//     progress.addEventListener("click", (e) => {
//         const rect = progress.getBoundingClientRect();

//         const thumb = window.getComputedStyle(video).getPropertyValue('--thumb');
//         const thumbSize = Number.parseInt(thumb);

//         const percent1 = (e.clientX - rect.left) / rect.width;
//         const correctedX = (percent1*2 - 1) * thumbSize/2;
//         const percent2 = (e.clientX + correctedX - rect.left) / rect.width;
//         const timePosition = video.duration * percent2;
//         video.currentTime = timePosition;
//     });

//     mute.addEventListener("click", (e) => {
//       video.muted = !video.muted;
//       if (video.muted) {
//         video.volume = volumeRange.value = 0;
//         volumeRange.value = 0;
//         volumeRange.setAttribute("style", `--loud-percent: 0`);
//       } else {
//         video.volume = 0.5;
//         volumeRange.value = 50;
//         volumeRange.setAttribute("style", `--loud-percent: 50%`);
//       }
//       updateMuteUI();
//     });

//     function updateMuteUI() {
//       if (video.muted) {
//         iconSoundOn.style.display = "none";
//         iconSoundOff.style.display = "block";
//       } else {
//         iconSoundOn.style.display = "block";
//         iconSoundOff.style.display = "none";
//       }
//     }

//     volumeRange.addEventListener("input", (e) => {
//       video.volume = e.target.value / 100;
//       video.muted = e.target.value < 0.01;
//       updateMuteUI();
//     });

//     // if (!document?.fullscreenEnabled) {
//     //   fullscreen.style.display = "none"; //Изменить на иконку
//     // }

//     fullscreen.addEventListener("click", (e) => {
//       handleFullscreen();
//     });

//     function handleFullscreen() {
//       if (document.fullscreenElement !== null) {
//         document.exitFullscreen();
//         setFullscreenData(false);
//       } else {
//         videoContainer.requestFullscreen();
//         setFullscreenData(true);
//       }
//     }

//     function setFullscreenData(state) {
//       videoContainer.setAttribute("data-fullscreen", !!state);
//     }

//     document.addEventListener("fullscreenchange", (e) => {
//       setFullscreenData(!!document.fullscreenElement);
//     });
//   });
// }
