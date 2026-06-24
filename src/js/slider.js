document.addEventListener("DOMContentLoaded", () => {

    const slides = document.querySelectorAll(".slide");
    const dotsContainer = document.querySelector(".slider-dots");
    let current = 0;
    let autoSlide;

    slides.forEach((_, index) => {

        const dot = document.createElement("button");

        if (index === 0) {
            dot.classList.add("active");
        }

        dot.addEventListener("click", () => {
            showSlide(index);
        });

        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".slider-dots button");

    function showSlide(index) {

        slides.forEach(slide =>
            slide.classList.remove("active")
        );

        dots.forEach(dot =>
            dot.classList.remove("active")
        );

        slides[index].classList.add("active");
        dots[index].classList.add("active");

        current = index;
    }

    function nextSlide() {
        current = (current + 1) % slides.length;
        showSlide(current);
    }

    document
        .querySelector(".slider-next")
        .addEventListener("click", nextSlide);

    document
        .querySelector(".slider-prev")
        .addEventListener("click", () => {

            current =
                (current - 1 + slides.length)
                % slides.length;

            showSlide(current);
        });

    function startAutoSlide() {
        autoSlide = setInterval(nextSlide, 5000);
    }

    startAutoSlide();

});