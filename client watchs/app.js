// app.js
const buttons = document.querySelectorAll(".addToCartBtn");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const product = {
      name: btn.dataset.name,
      price: parseInt(btn.dataset.price),
      category: btn.dataset.category
    };

    localStorage.setItem("selectedProduct", JSON.stringify(product));
    window.location.href = "checkout.html";
  });
});
