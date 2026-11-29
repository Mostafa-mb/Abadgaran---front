import { MobileFilterComponent } from "../components/mobileFilters/mobileFilter.js";
import { MobileSortComponent } from "../components/mobileSort/mobileSort.js";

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

const productSort = new MobileSortComponent({
  panelId: "product-sort",
  openBtnId: "sort-btn",
  closeBtnId: "sorting-close-btn",
  defaultValue: "default",
  onChange: ({ value, label }) => {
    console.log("مرتب‌سازی فعال:", value, "| عنوان:", label);
  },
});