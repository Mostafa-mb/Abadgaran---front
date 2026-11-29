const filterBtn = document.getElementById("filter-btn");
const filterCloseBtn = document.getElementById("filter-close-btn");
const productFilterPanel = document.getElementById("product-filter");

function openMobileFilter() {
  productFilterPanel?.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function closeMobileFilter() {
  productFilterPanel?.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
}

filterBtn?.addEventListener("click", openMobileFilter);
filterCloseBtn?.addEventListener("click", closeMobileFilter);
