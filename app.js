// Product page controller: API, search, filters, sorting and cart.

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const searchInput = document.getElementById("product-search");
  const sortSelect = document.getElementById("product-sort");
  const categoryTabs = document.getElementById("category-tabs");
  const loadingState = document.getElementById("loading-state");
  const errorState = document.getElementById("error-state");
  const emptyState = document.getElementById("empty-state");
  const retryButton = document.getElementById("retry-button");
  const cartCount = document.getElementById("cart-count");

  let products = [];
  let selectedCategory = "all";
  let cart = readCart();

  function readCart() {
    try {
      const saved = JSON.parse(localStorage.getItem("rabtech-cart") || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  function updateCartCount() {
    const count = cart.reduce(
      (total, item) => total + Number(item.quantity || 0), 0
    );

    cartCount.textContent = String(count);
  }

  function saveCart() {
    try {
      localStorage.setItem("rabtech-cart", JSON.stringify(cart));
    } catch (error) {
      console.error("Unable to save cart:", error);
      alert("Cart could not be saved. Please try again.");
    }

    updateCartCount();
  }

  // Add product and its image to localStorage
  function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      existing.quantity = Number(existing.quantity || 0) + 1;
      existing.image = product.image;
      existing.title = product.title;
      existing.price = product.price;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }

    saveCart();
  }

  function showLoading(isLoading) {
    loadingState.hidden = !isLoading;

    if (isLoading) {
      grid.innerHTML = "";
      errorState.hidden = true;
      emptyState.hidden = true;
    }
  }

  function showError() {
    loadingState.hidden = true;
    grid.innerHTML = "";
    emptyState.hidden = true;
    errorState.hidden = false;
  }

  async function loadProducts() {
    showLoading(true);

    try {
      const [productData, categories] = await Promise.all([
        fetchProducts(),
        fetchProductCategories()
      ]);

      products = productData;

      // Refresh image URLs for previously saved cart items
      let cartChanged = false;

      cart.forEach(item => {
        const product = products.find(p => p.id === item.id);

        if (product && (!item.image || item.image !== product.image)) {
          item.image = product.image;
          cartChanged = true;
        }
      });

      if (cartChanged) {
        saveCart();
      }

      renderCategoryTabs(categories);
      renderProducts();
      loadingState.hidden = true;

    } catch (error) {
      console.error("Unable to load products:", error);
      showError();
    }
  }

  function renderCategoryTabs(categories) {
    categoryTabs.innerHTML = "";

    categoryTabs.appendChild(createCategoryButton("all", "All"));

    categories.forEach(category => {
      categoryTabs.appendChild(
        createCategoryButton(category, category)
      );
    });

    updateActiveCategory();
  }

  function createCategoryButton(value, label) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "category-tab";
    button.dataset.category = value;
    button.textContent = label;
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => {
      selectedCategory = value;
      updateActiveCategory();
      renderProducts();
    });

    return button;
  }

  function updateActiveCategory() {
    categoryTabs.querySelectorAll(".category-tab").forEach(button => {
      const active = button.dataset.category === selectedCategory;

      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function getVisibleProducts() {
    const query = searchInput.value.trim().toLowerCase();

    let visible = products.filter(product => {
      const matchesCategory =
        selectedCategory === "all" ||
        product.category === selectedCategory;

      const matchesSearch =
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });

    switch (sortSelect.value) {
      case "low-high":
        visible.sort((a, b) => a.price - b.price);
        break;
      case "high-low":
        visible.sort((a, b) => b.price - a.price);
        break;
      case "az":
        visible.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "za":
        visible.sort((a, b) => b.title.localeCompare(a.title));
        break;
    }

    return visible;
  }

  function renderProducts() {
    const visibleProducts = getVisibleProducts();

    grid.innerHTML = "";
    emptyState.hidden = visibleProducts.length !== 0;

    visibleProducts.forEach(product => {
      const card = document.createElement("article");
      card.className = "product-card";

      const image = document.createElement("img");
      image.className = "product-image";
      image.src = product.image;
      image.alt = product.title;
      image.loading = "lazy";

      const category = document.createElement("p");
      category.className = "product-category";
      category.textContent = product.category;

      const title = document.createElement("h3");
      title.className = "product-title";
      title.textContent = product.title;

      const description = document.createElement("p");
      description.className = "product-description";
      description.textContent = product.description;

      const footer = document.createElement("div");
      footer.className = "product-card-footer";

      const price = document.createElement("strong");
      price.className = "product-price";
      price.textContent = `$${product.price.toFixed(2)}`;

      const addButton = document.createElement("button");
      addButton.type = "button";
      addButton.className = "button";
      addButton.textContent = "Add to cart";

      addButton.addEventListener("click", () => {
        addToCart(product);
      });

      footer.append(price, addButton);
      card.append(image, category, title, description, footer);
      grid.appendChild(card);
    });
  }

  searchInput.addEventListener("input", renderProducts);
  sortSelect.addEventListener("change", renderProducts);
  retryButton.addEventListener("click", loadProducts);

  updateCartCount();
  loadProducts();
});