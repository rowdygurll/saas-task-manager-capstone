
const productList = document.getElementById("product-list");
const searchInput = document.getElementById("product-search");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("product-sort");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");

let allProducts = [];

async function loadProducts() {
  loading.hidden = false;
  errorMessage.hidden = true;

  try {
    allProducts = await fetchProducts();

    // Restore saved category preference
    const savedCategory = localStorage.getItem("selectedCategory");

    const categories = [...new Set(
      allProducts.map(product => product.category)
    )];

    categories.forEach(category => {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categoryFilter.appendChild(option);
    });

    if (categories.includes(savedCategory)) {
      categoryFilter.value = savedCategory;
    }

    displayProducts(allProducts);
    filterAndDisplayProducts();

  } catch (error) {
    errorMessage.textContent =
      "Products could not be loaded. Please try again.";
    errorMessage.hidden = false;
  } finally {
    loading.hidden = true;
  }
}

function displayProducts(products) {
  productList.replaceChildren();

  if (products.length === 0) {
    productList.textContent = "No products found.";
    return;
  }

  products.forEach(product => {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = product.title;

    const price = document.createElement("p");
    price.textContent = `Price: $${product.price}`;

    const category = document.createElement("p");
    category.textContent = `Category: ${product.category}`;

    card.append(title, price, category);
    productList.appendChild(card);
  });
}

function filterAndDisplayProducts() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;
  const sortOrder = sortSelect.value;

  let filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm);

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (sortOrder === "asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  displayProducts(filteredProducts);
}

// Search, category and sorting events
searchInput.addEventListener("input", filterAndDisplayProducts);

categoryFilter.addEventListener("change", () => {
  localStorage.setItem("selectedCategory", categoryFilter.value);
  filterAndDisplayProducts();
});

sortSelect.addEventListener("change", filterAndDisplayProducts);

// Start application
loadProducts();
