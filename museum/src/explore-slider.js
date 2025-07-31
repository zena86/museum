function initComparisons() {
  let images, i;
  images = document.getElementsByClassName("img-comp-overlay");
  for (i = 0; i < images.length; i++) {
    compareImages(images[i]);
  }

  function compareImages(overlayImg) {
    let handler,
      isClicked = false,
      w,
      h;

    //const container = overlayImg.parentElement;

    w = overlayImg.offsetWidth;
    h = overlayImg.offsetHeight;
    overlayImg.style.width = w / 2 + "px";

    handler = document.createElement("div");
    handler.setAttribute("class", "img-comp-slider");
    overlayImg.parentElement.insertBefore(handler, overlayImg);

    handler.style.top = h / 2 - handler.offsetHeight / 2 + "px";
    handler.style.left = w / 2 - handler.offsetWidth / 2 + "px";

    handler.addEventListener("mousedown", slideReady);
    window.addEventListener("mouseup", slideFinish);
    //container.addEventListener("mouseleave", slideFinish);
    //window.addEventListener("mouseleave", slideFinish);
    handler.addEventListener("touchstart", slideReady);
    window.addEventListener("touchend", slideFinish);

    function slideReady(e) {
      e.preventDefault();

      isClicked = true;

      window.addEventListener("mousemove", slideMove);
      window.addEventListener("touchmove", slideMove);
    }

    function slideFinish() {
      isClicked = false;
    }

    function slideMove(e) {
      let cursorPosX;
      if (!isClicked) return false;

      cursorPosX = getCursorPos(e);

      if (cursorPosX < 0) cursorPosX = 0;
      if (cursorPosX > w) cursorPosX = w;

      if (e.buttons || e.changedTouches)
        slide(cursorPosX);
    }

    function getCursorPos(e) {
      let overlayRect,
        cursorPos = 0;
      e = e.changedTouches ? e.changedTouches[0] : e;

      overlayRect = overlayImg.getBoundingClientRect();
      cursorPos = e.pageX - overlayRect.left;
      cursorPos = cursorPos - window.pageXOffset;
      return cursorPos;
    }

    function slide(cursorPosition) {
      overlayImg.style.width = cursorPosition + "px";
      handler.style.left =
        overlayImg.offsetWidth - handler.offsetWidth / 2 + "px";
    }
  }
}

initComparisons();
