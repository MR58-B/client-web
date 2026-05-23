
  const slides = document.getElementById("slides");
  const totalSlides = slides.children.length;
  const indicators = document.getElementById("indicators");

  let index = 0;

  // Create dots
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");

    dot.addEventListener("click", () => {
      index = i;
      updateCarousel();
    });

    indicators.appendChild(dot);
  }

  function updateCarousel() {
    slides.style.transform = `translateX(-${index * 100}%)`;

    const dots = document.querySelectorAll(".dot");
    dots.forEach(dot => dot.classList.remove("active"));
    dots[index].classList.add("active");
  }

  function autoPlay() {
    index++;
    if (index >= totalSlides) index = 0;
    updateCarousel();
  }

  setInterval(autoPlay, 3000); // change every 3 seconds


  function changeText() {
    const text = document.getElementById("dynamicText");

    if (text.innerHTML === "Welcome to B@teluer Collections") {
        text.innerHTML = "New Arrivals and Big Discounts Available";
    } else {
        text.innerHTML = "Welcome to B@teluer Collections";
    }
}


