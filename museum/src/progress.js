const progressBars = document.querySelectorAll('.progress');

progressBars.forEach(progress => {
  progress.addEventListener('input', function () {
    const value = this.value;
    this.style.background = `linear-gradient(to right, #710707 0%, #710707 ${value}%, #fff ${value}%, #c4c4c4 100%)`;
  });
});
