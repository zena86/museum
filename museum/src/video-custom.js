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
      const iconFullscreenEnter = fullscreen.querySelector(
        ".icon-fullscreen-enter"
      );
      const iconFullscreenExit = fullscreen.querySelector(
        ".icon-fullscreen-exit"
      );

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

      function seekVideoByEvent(e) {
        console.log("seekVideoByEvent");
        const rect = progress.getBoundingClientRect();
        const thumb = window
          .getComputedStyle(video)
          .getPropertyValue("--thumb");
        const thumbSize = Number.parseInt(thumb);
        const percent1 = (e.clientX - rect.left) / rect.width;
        const correctedX = ((percent1 * 2 - 1) * thumbSize) / 2;
        const percent2 = (e.clientX + correctedX - rect.left) / rect.width;
        const timePosition = video.duration * percent2;
        console.log(`timePosition ${timePosition}`);
        video.currentTime = timePosition;
      }

      video.addEventListener("timeupdate", () => {
        if (isSeeking) return;

        const percent = (video.currentTime / video.duration) * 100;
        progress.value = percent;
        progress.setAttribute("style", `--progress-percent: ${percent}%`);
      });

      progress.addEventListener("click", (e) => {
        seekVideoByEvent(e);
        // const rect = progress.getBoundingClientRect();
        // const thumb = window
        //   .getComputedStyle(video)
        //   .getPropertyValue("--thumb");
        // const thumbSize = Number.parseInt(thumb);
        // const percent1 = (e.clientX - rect.left) / rect.width;
        // const correctedX = ((percent1 * 2 - 1) * thumbSize) / 2;
        // const percent2 = (e.clientX + correctedX - rect.left) / rect.width;
        // const timePosition = video.duration * percent2;
        // video.currentTime = timePosition;
      });

      progress.addEventListener("pointerdown", (e) => {
        isSeeking = true;
        seekVideoByEvent(e);
      });

      document.addEventListener("pointermove", (e) => {
        if (isSeeking) {
          seekVideoByEvent(e);
        }
      });

      document.addEventListener("pointerup", (e) => {
        if (isSeeking) {
          isSeeking = false;
          seekVideoByEvent(e);
        }
      });

      // progress.addEventListener("mousedown", () => {
      //   isSeeking = true;
      // });

      // document.addEventListener("mouseup", () => {
      //   if (isSeeking) {
      //     isSeeking = false;
      //   }
      // });

      progress.addEventListener("mousedown", (e) => {
        isSeeking = true;
        seekVideoByEvent(e);
      });

      document.addEventListener("mousemove", (e) => {
        if (isSeeking) {
          seekVideoByEvent(e);
        }
      });

      document.addEventListener("mouseup", (e) => {
        if (isSeeking) {
          isSeeking = false;
          seekVideoByEvent(e);
        }
      });

      function updateMuteUI() {
        iconSoundOn.style.display = video.muted ? "none" : "block";
        iconSoundOff.style.display = video.muted ? "block" : "none";
      }

      mute.addEventListener("click", () => {
        video.muted = !video.muted;
        if (video.muted) {
          video.volume = 0;
          volumeRange.value = 0;
        } else {
          video.volume = 0.5;
          volumeRange.value = 50;
        }
        volumeRange.setAttribute(
          "style",
          `--loud-percent: ${volumeRange.value}%`
        );
        updateMuteUI();
      });

      volumeRange.addEventListener("input", (e) => {
        video.volume = e.target.value / 100;
        video.muted = e.target.value < 0.01;
        updateMuteUI();
        volumeRange.setAttribute("style", `--loud-percent: ${e.target.value}%`);
      });

      video.addEventListener("volumechange", updateMuteUI);
      updateMuteUI();

      function updateFullscreenUI() {
        if (document.fullscreenElement) {
          iconFullscreenEnter.style.display = "none";
          iconFullscreenExit.style.display = "block";
        } else {
          iconFullscreenEnter.style.display = "block";
          iconFullscreenExit.style.display = "none";
        }
      }

      function handleFullscreen() {
        const isInFullscreen = document.fullscreenElement != null;

        if (isInFullscreen) {
          if (document.exitFullscreen) {
            document.exitFullscreen().catch((err) => {
              console.warn("Failed to exit fullscreen:", err);
            });
          }
          setFullscreenData(false);
        } else {
          if (videoContainer.requestFullscreen) {
            videoContainer.requestFullscreen().catch((err) => {
              console.warn("Failed to enter fullscreen:", err);
            });
            setFullscreenData(true);
          }
        }
      }

      fullscreen.addEventListener("click", () => {
        handleFullscreen();
        updateFullscreenUI();
      });

      function setFullscreenData(state) {
        videoContainer.setAttribute("data-fullscreen", !!state);
      }

      document.addEventListener("fullscreenchange", () => {
        setFullscreenData(!!document.fullscreenElement);
        updateFullscreenUI();
      });
    });

    function showPlaybackRateIndicator(video, rate) {
      const container = video.closest(".video-container");
      const rateIndicator = container?.querySelector(
        ".playback-rate-indicator"
      );
      if (!rateIndicator) return;

      rateIndicator.textContent = `${rate.toFixed(2)}×`;
      rateIndicator.style.opacity = "1";

      clearTimeout(rateIndicator._timeout);
      rateIndicator._timeout = setTimeout(() => {
        rateIndicator.style.opacity = "0";
      }, 800);
    }

    document.addEventListener("keydown", (e) => {

      if (e.target && e.target.classList.contains('editable'))
        return;

      const currentSlide = document.querySelector(
        ".slider-for .slick-slide.slick-current.slick-active"
      );
      const video = currentSlide?.querySelector("video");

      if (!video) return;

      if (e.code === "Space") {
        e.preventDefault();
        if (video.paused || video.ended) {
          video.play();
        } else {
          video.pause();
        }
      }

      if (e.code === "KeyM") {
        e.preventDefault();
        video.muted = !video.muted;
      }

      if (e.code === "KeyF") {
        e.preventDefault();
        const currentContainer = video.closest(".video-container");
        if (!currentContainer) return;

        const isInFullscreen = document.fullscreenElement != null;

        if (isInFullscreen) {
          document.exitFullscreen();
        } else {
          currentContainer.requestFullscreen();
        }
      }

      if (e.shiftKey && e.code === "Comma") {
        e.preventDefault();
        video.playbackRate = Math.min(video.playbackRate + 0.25, 5);
        showPlaybackRateIndicator(video, video.playbackRate);
      }

      if (e.shiftKey && e.code === "Period") {
        e.preventDefault();
        video.playbackRate = Math.max(video.playbackRate - 0.25, 0.25);
        showPlaybackRateIndicator(video, video.playbackRate);
      }
    });
  });
}
