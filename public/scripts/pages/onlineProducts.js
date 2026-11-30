import { MobileFilterComponent } from "../components/mobileFilters/mobileFilter.js";
import { MobileSortComponent } from "../components/mobileSort/mobileSort.js";
import { DesktopSortComponent } from "../components/desktopSort/desktopSort.js";
import { DesktopFilterComponent } from "../components/desktopFilter/desktopFilter.js";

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

const desktopSort = new DesktopSortComponent({
  containerId: "desktopSort-section",
  defaultValue: "default",
  onChange: ({ value, label }) => {
    console.log("سورت دسکتاپ تغییر کرد:", value, label);
  },
});

const desktopFilter = new DesktopFilterComponent({
  containerId: "desktopFilter-section",
  onChange: ({ search, categories }) => {
    console.log("وضعیت فیلتر دسکتاپ:", { search, categories });
  },
});
