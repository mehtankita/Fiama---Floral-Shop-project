import '../scss/styles.scss'
import * as bootstrap from 'bootstrap'






document.querySelectorAll(".add-cart-btn").forEach(btn => {
  btn.addEventListener("click", function () {

    const card = this.closest(".product-card");

    const title = card.querySelector("h5").innerText;
    const image = card.querySelector(".product-image img").src;

    document.querySelector("#modalTitle").innerText = title;
    document.querySelector("#modalImage").src = image;

  });
});


