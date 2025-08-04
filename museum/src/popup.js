document.addEventListener("DOMContentLoaded", () => {
  const buyNowBtn = document.querySelector(".buy-btn");
  const overlay = document.getElementById("overlay");
  const slideForm = document.getElementById("slideForm");
  const closeForm = document.getElementById("closeForm");

  function openForm() {
    slideForm.classList.add("active");
    overlay.classList.add("active");
    document.body.classList.add('_lock');
  }

  function closeFormFunc() {
    slideForm.classList.remove("active");
    overlay.classList.remove("active");
    document.body.classList.remove('_lock');
  }

  buyNowBtn.addEventListener("click", openForm);
  closeForm.addEventListener("click", closeFormFunc);
  overlay.addEventListener("click", closeFormFunc);
});