const totalDisplay = document.querySelector(".total");
const proceedBtn = document.getElementById("proceed-btn");


proceedBtn.addEventListener("click", () => {
  window.location.href = "command.html";
});


function updateTotal() {
  let total = 0;
  document.querySelectorAll(".card").forEach(card => {
    const priceText = card.querySelector(".unit-price").textContent;
    const unitPrice = parseFloat(priceText.replace(/[^0-9.]/g, ""));
    const quantity = parseInt(card.querySelector(".quantity").textContent);
    total += unitPrice * quantity;
  });
  totalDisplay.textContent = `${total.toFixed(2)} $`;
}


document.addEventListener("click", e => {
  if (e.target.classList.contains("plus-btn")) {
    const quantitySpan = e.target.nextElementSibling;
    quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
  }

  if (e.target.classList.contains("minus-btn")) {
    const quantitySpan = e.target.previousElementSibling;
    let quantity = parseInt(quantitySpan.textContent);
    if (quantity > 0) quantitySpan.textContent = quantity - 1;
  }

  if (e.target.classList.contains("delete-btn")) {
    e.target.closest(".col-md-3").remove();
  }

  if (e.target.classList.contains("heart-btn")) {
    e.target.classList.toggle("liked");
  }

  updateTotal();
});
