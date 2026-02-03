// JS placeholder (dropdown, mobile menu, etc.)
//console.log("Navbar loaded successfully");
//console.log("Hero section loaded");

console.log("Landing page loaded successfully");
const slider = document.getElementById("slider");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

const scrollAmount = () =>
  slider.querySelector(".deal-card").offsetWidth + 16;

next?.addEventListener("click", () => {
  slider.scrollLeft += scrollAmount();
});

prev?.addEventListener("click", () => {
  slider.scrollLeft -= scrollAmount();
});



const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

prevBtn.addEventListener("click", () => {
  alert("Previous slide (demo)");
});

nextBtn.addEventListener("click", () => {
  alert("Next slide (demo)");
});
const accordionHeaders = document.querySelectorAll(".accordion-header");

accordionHeaders.forEach(header => {
  header.addEventListener("click", () => {
    const item = header.parentElement;
    const isActive = item.classList.contains("active");

    document.querySelectorAll(".accordion-item").forEach(i => {
      i.classList.remove("active");
      i.querySelector(".icon").textContent = "+";
    });

    if (!isActive) {
      item.classList.add("active");
      header.querySelector(".icon").textContent = "−";
    }
  });
});
