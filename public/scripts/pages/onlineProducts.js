import { MobileFilterComponent } from "../components/mobileFilters/mobileFilter.js";

const productFilter = new MobileFilterComponent({
  panelId: "product-filter",
  openBtnId: "filter-btn",
  closeBtnId: "filter-close-btn",
  onApply: (selectedCategories) => {
    console.log("گروه‌های انتخاب‌شده:", selectedCategories);
    // اینجا فیلتر کردن محصولات یا ارسال درخواست به API انجام می‌شود
  },
  onReset: () => {
    console.log("فیلترها پاک شدند");
  },
});