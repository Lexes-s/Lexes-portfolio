(function () {
  const slides = document.querySelectorAll(".carousel-slide");
  if (slides.length <= 1) return;

  let index = 0;
  const interval = 4000;

  setInterval(function () {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
  }, interval);
})();
