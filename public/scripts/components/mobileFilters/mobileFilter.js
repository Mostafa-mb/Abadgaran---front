export class MobileFilterComponent {
  constructor({
    panelId = "product-filter",
    openBtnId = "filter-btn",
    closeBtnId = "filter-close-btn",
    applyBtnSelector = "[data-filter-apply]",
    resetBtnSelector = "[data-filter-reset]",
    checkboxSelector = ".category-filter-checkbox",
    overlayId = "overlay",
    onApply = null,
    onReset = null,
  } = {}) {
    this.panel = document.getElementById(panelId);
    this.openBtn = document.getElementById(openBtnId);
    this.closeBtn = document.getElementById(closeBtnId);
    this.overlay = document.getElementById(overlayId);
    this.checkboxSelector = checkboxSelector;
    this.onApply = onApply;
    this.onReset = onReset;

    this.applyBtn = this.panel?.querySelector(applyBtnSelector);
    this.resetBtn = this.panel?.querySelector(resetBtnSelector);

    this.open = this.open.bind(this);
    this.close = this.close.bind(this);
    this.handleApply = this.handleApply.bind(this);
    this.handleReset = this.handleReset.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);

    this.bindEvents();
  }

  bindEvents() {
    this.openBtn?.addEventListener("click", this.open);
    this.closeBtn?.addEventListener("click", this.close);
    this.overlay?.addEventListener("click", this.close);
    this.applyBtn?.addEventListener("click", this.handleApply);
    this.resetBtn?.addEventListener("click", this.handleReset);
    document.addEventListener("keydown", this.handleKeyDown);
  }

  open() {
    if (!this.panel) return;
    this.panel.classList.remove("hidden");
    this.overlay?.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  }

  close() {
    if (!this.panel) return;
    this.panel.classList.add("hidden");
    this.overlay?.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }

  getSelectedValues() {
    if (!this.panel) return [];
    return Array.from(
      this.panel.querySelectorAll(`${this.checkboxSelector}:checked`),
    ).map((cb) => cb.value);
  }

  handleApply() {
    const selectedValues = this.getSelectedValues();
    if (typeof this.onApply === "function") {
      this.onApply(selectedValues);
    }
    this.close();
  }

  handleReset() {
    if (!this.panel) return;
    this.panel.querySelectorAll(this.checkboxSelector).forEach((cb) => {
      cb.checked = false;
    });
    if (typeof this.onReset === "function") {
      this.onReset([]);
    }
  }

  handleKeyDown(e) {
    if (
      e.key === "Escape" &&
      this.panel &&
      !this.panel.classList.contains("hidden")
    ) {
      this.close();
    }
  }
}
