// API layer: all remote data requests are kept in this file.
const API_BASE_URL = "https://fakestoreapi.com";

async function fetchProducts() {
  const response = await fetch(`${API_BASE_URL}/products`);
  if (!response.ok) {
    throw new Error(`Product request failed (${response.status})`);
  }
  return response.json();
}

async function fetchProductCategories() {
  const response = await fetch(`${API_BASE_URL}/products/categories`);
  if (!response.ok) {
    throw new Error(`Category request failed (${response.status})`);
  }
  return response.json();
}
