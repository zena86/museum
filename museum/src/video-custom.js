const supportsVideo = !!document.createElement("video").canPlayType;

if (supportsVideo) {
  document.addEventListener("DOMContentLoaded", () => {
    const videoContainer = document.querySelector(".video-container");
    const video = document.getElementById("video");
    const videoControls = document.getElementById("video-controls");
    video.controls = false;
    videoControls.style.display = "flex";

    const bigStart = document.querySelector(".big-start");
    const playPause = document.getElementById("play-pause");
    const playIcon = playPause.querySelector(".play-icon");
    const pauseIcon = playPause.querySelector(".pause-icon");
    const progress = document.getElementById("progress");
    const mute = document.querySelector(".volume");
    const iconSoundOn = mute.querySelector(".icon-sound-on");
    const iconSoundOff = mute.querySelector(".icon-sound-off");
    const volumeRange = document.querySelector(".volume-range");
    const fullscreen = document.getElementById("fs");

    function togglePlayPause() {
      if (video.paused || video.ended) {
        video.play();
      } else {
        video.pause();
      }
    }

    function updatePlayPauseUI() {
      if (video.paused || video.ended) {
        if (playIcon) playIcon.style.display = "block";
        if (pauseIcon) pauseIcon.style.display = "none";
        bigStart.style.display = "block";
      } else {
        if (playIcon) playIcon.style.display = "none";
        if (pauseIcon) pauseIcon.style.display = "block";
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
      const percent = (video.currentTime / video.duration) * 100;
      progress.value = percent;
      updateProgressFill(percent);
    });

    function updateProgressFill(percent) {
      progress.setAttribute("style", `--progress-percent: ${percent}%`);
    }

    progress.addEventListener("click", (e) => {
        const rect = progress.getBoundingClientRect();

        const thumb = window.getComputedStyle(video).getPropertyValue('--thumb');
        const thumbSize = Number.parseInt(thumb);

        const percent1 = (e.clientX - rect.left) / rect.width;
        const correctedX = (percent1*2 - 1) * thumbSize/2;
        const percent2 = (e.clientX + correctedX - rect.left) / rect.width;
        const timePosition = video.duration * percent2;
        video.currentTime = timePosition;
    });

    mute.addEventListener("click", (e) => {
      video.muted = !video.muted;
      if (video.muted) {
        video.volume = volumeRange.value = 0;
        volumeRange.value = 0;
        volumeRange.setAttribute("style", `--loud-percent: 0`);
      } else {
        video.volume = 0.5;
        volumeRange.value = 50;
        volumeRange.setAttribute("style", `--loud-percent: 50%`);
      }
      updateMuteUI();
    });

    function updateMuteUI() {
      if (video.muted) {
        iconSoundOn.style.display = "none";
        iconSoundOff.style.display = "block";
      } else {
        iconSoundOn.style.display = "block";
        iconSoundOff.style.display = "none";
      }
    }

    volumeRange.addEventListener("input", (e) => {
      video.volume = e.target.value / 100;
      video.muted = e.target.value < 0.01;
      updateMuteUI();
    });

    if (!document?.fullscreenEnabled) {
      fullscreen.style.display = "none"; //Изменить на иконку
    }

    fullscreen.addEventListener("click", (e) => {
      handleFullscreen();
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

    document.addEventListener("fullscreenchange", (e) => {
      setFullscreenData(!!document.fullscreenElement);
    });
  });
}
