const slides = [
  { image: "slide1.jpg", tagLine: "Impressions tous formats <span>en boutique et en ligne</span>" },
  { image: "slide2.jpg", tagLine: "Tirages haute définition grand format <span>pour vos bureaux et events</span>" },
  { image: "slide3.jpg", tagLine: "Grand choix de couleurs <span>de CMJN aux Pantone</span>" },
  { image: "slide4.png", tagLine: "Autocollants <span>avec découpe laser sur mesure</span>" }
];

(function () {
  const IMG_BASE = "./assets/images/slideshow/";
  const banner = document.getElementById("banner");
  const imgEl = banner.querySelector(".banner-img");
  const taglineEl = document.getElementById("bannerTagline");
  const prevBtn = banner.querySelector(".arrow_left");
  const nextBtn = banner.querySelector(".arrow_right");
  const dotsWrap = banner.querySelector(".dots");

  let index = 0;

  // Génération des dots
  slides.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.className = "dot" + (i === 0 ? " dot_selected" : "");
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Aller à la diapositive ${i + 1}`);
    dot.addEventListener("click", () => go(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function render() {
    const { image, tagLine } = slides[index];
    imgEl.src = IMG_BASE + image;
    taglineEl.innerHTML = tagLine;
    dots.forEach((d, i) => d.classList.toggle("dot_selected", i === index));
  }

  function go(i) {
    if (i < 0) i = slides.length - 1;
    if (i >= slides.length) i = 0;
    index = i;
    render();
  }

  prevBtn.addEventListener("click", () => go(index - 1));
  nextBtn.addEventListener("click", () => go(index + 1));

  // Navigation clavier quand la bannière a le focus
  banner.tabIndex = 0;
  banner.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") go(index - 1);
    if (e.key === "ArrowRight") go(index + 1);
  });

  // Auto-play (pause au survol)
  let timer = setInterval(() => go(index + 1), 5000);
  banner.addEventListener("mouseenter", () => clearInterval(timer));
  banner.addEventListener("mouseleave", () => (timer = setInterval(() => go(index + 1), 5000)));

  render(); // init
})();