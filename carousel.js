const slides = document.getElementById("slides");
const dotsContainer = document.getElementById("dots");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;
const totalSlides = slides.children.length;

// Create dots
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goToSlide(i));
  dotsContainer.appendChild(dot);
}

function updateDots() {
  Array.from(dotsContainer.children).forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentIndex);
  });
}

function goToSlide(index) {
  currentIndex = (index + totalSlides) % totalSlides;
  slides.style.transform = `translateX(-${100 * currentIndex}%)`;
  updateDots();
}

prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));
