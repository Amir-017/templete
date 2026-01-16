const servicesSection = document.querySelector(".services");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        servicesSection.classList.add("show");
      }
    });
  },
  {
    threshold: 0.2, // يظهر لما 20% من السيكشن يدخل الشاشة
  }
);

observer.observe(servicesSection);
// Testimonial Slider
let currentSlideIndex = 1;

function changeSlide(n) {
  showSlide((currentSlideIndex += n));
}

function currentSlide(n) {
  showSlide((currentSlideIndex = n));
}

function showSlide(n) {
  const slides = document.querySelectorAll(".testimonial-slide");
  const dots = document.querySelectorAll(".dot");

  if (n > slides.length) {
    currentSlideIndex = 1;
  }
  if (n < 1) {
    currentSlideIndex = slides.length;
  }

  slides.forEach((slide) => {
    slide.classList.remove("active");
  });
  dots.forEach((dot) => {
    dot.classList.remove("active");
  });

  slides[currentSlideIndex - 1].classList.add("active");
  dots[currentSlideIndex - 1].classList.add("active");
}

// Initialize first slide
showSlide(currentSlideIndex);

// Auto slide every 8 seconds (optional)
setInterval(() => {
  changeSlide(1);
}, 8000);

// Offers Animation on Scroll
const offersItems = document.querySelectorAll(".offers__item");

const offersObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.transform = "translateY(0)";
          entry.target.style.opacity = "1";
          entry.target.style.transition = "all 0.8s ease-out";
        }, index * 200);
      }
    });
  },
  {
    threshold: 0.1,
  }
);

offersItems.forEach((item) => {
  offersObserver.observe(item);
});

const preloader = document.getElementsByClassName("preloader")[0];
const header = document.getElementsByClassName("header")[0];
const offers = document.getElementsByClassName("offers__item");

window.onload = function () {
  setTimeout(function () {
    if (preloader) {
      preloader.style.transition = "opacity 300ms";
      preloader.style.opacity = 0;
      setTimeout(function () {
        preloader.style.display = "none";
      }, 400);
    }
  }, 1000);
};

window.onscroll = function () {
  if (header) {
    if (scrollY > 300) {
      header.classList.add("fixed-bar");
    } else {
      header.classList.remove("fixed-bar");
    }
  }
};
const offersContainer = document.getElementsByClassName("offers")[0];

observer.observe(offersContainer);
