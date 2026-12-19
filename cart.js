// Cart page controller

document.addEventListener("DOMContentLoaded", () => {
  const cartItemsContainer = document.getElementById("cart-page-items");
  const cartTotalContainer = document.getElementById("cart-page-total");

  function getCart() {
    try {
      const saved = JSON.parse(
        localStorage.getItem("rabtech-cart") || "[]"
      );

      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      console.error("Unable to read cart:", error);
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem("rabtech-cart", JSON.stringify(cart));
    } catch (error) {
      console.error("Unable to save cart:", error);
    }
  }

  function renderCart() {
    const cart = getCart();

    cartItemsContainer.innerHTML = "";
    cartTotalContainer.innerHTML = "";

    if (cart.length === 0) {
      const emptyMessage = document.createElement("div");
      emptyMessage.className = "cart-empty";

      const heading = document.createElement("h2");
      heading.textContent = "Your cart is empty!";

      const message = document.createElement("p");
      message.textContent = "Please add products to your cart.";

      const shopLink = document.createElement("a");
      shopLink.href = "products.html";
      shopLink.className = "button";
      shopLink.textContent = "Shop Now";

      emptyMessage.append(heading, message, shopLink);
      cartItemsContainer.appendChild(emptyMessage);
      return;
    }

    let total = 0;

    cart.forEach(item => {
      const price = Number(item.price) || 0;
      const quantity = Number(item.quantity) || 0;
      const subtotal = price * quantity;

      total += subtotal;

      const row = document.createElement("div");
      row.className = "cart-page-item";

      // Product image
      const image = document.createElement("img");
      image.className = "cart-product-image";
      image.src = item.image || "";
      image.alt = item.title;

      image.onerror = () => {
        image.style.display = "none";
      };

      // Product details
      const details = document.createElement("div");
      details.className = "cart-page-details";

      const title = document.createElement("h3");
      title.textContent = item.title;

      const priceText = document.createElement("p");
      priceText.textContent = `Price: $${price.toFixed(2)}`;

      const quantityText = document.createElement("p");
      quantityText.textContent = `Quantity: ${quantity}`;

      const subtotalText = document.createElement("p");
      subtotalText.textContent = `Subtotal: $${subtotal.toFixed(2)}`;

      details.append(
        title,
        priceText,
        quantityText,
        subtotalText
      );

      // Remove button
      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "button";
      removeButton.textContent = "Remove";

      removeButton.addEventListener("click", () => {
        const updatedCart = getCart().filter(
          product => product.id !== item.id
        );

        saveCart(updatedCart);
        renderCart();
      });

      row.append(image, details, removeButton);
      cartItemsContainer.appendChild(row);
    });

    // Cart total
    const totalHeading = document.createElement("h2");
    totalHeading.textContent = `Total: $${total.toFixed(2)}`;

    cartTotalContainer.appendChild(totalHeading);
  }

  renderCart();
});