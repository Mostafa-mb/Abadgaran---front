export class MobileFilterComponent {
  constructor({
    panelId = "product-filter",
    openBtnId = "filter-btn",
    closeBtnId = "filter-close-btn",
    applyBtnSelector = "[data-filter-apply]",
    resetBtnSelector = "[data-filter-reset]",
    checkboxSelector = ".category-filter-checkbox",
    transitionDuration = 200,
    onApply = null,
    onReset = null,
  } = {}) {
    this.panel = document.getElementById(panelId);
    this.openBtn = document.getElementById(openBtnId);
    this.closeBtn = document.getElementById(closeBtnId);
    this.checkboxSelector = checkboxSelector;
    this.transitionDuration = transitionDuration;
    this.onApply = onApply;
    this.onReset = onReset;

    this.applyBtn = this.panel?.querySelector(applyBtnSelector);
    this.resetBtn = this.panel?.querySelector(resetBtnSelector);
    this._hideTimeout = null;

    this.open = this.open.bind(this);
    this.close = this.close.bind(this);
    this.handleApply = this.handleApply.bind(this);
    this.handleReset = this.handleReset.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);

    this.ensureClosedOnInit();
    this.bindEvents();
  }

  ensureClosedOnInit() {
    if (!this.panel) return;
    this.panel.classList.add("opacity-0", "pointer-events-none", "hidden");
    this.panel.classList.remove("opacity-100");
    document.body.classList.remove("overflow-hidden");
  }

  bindEvents() {
    this.openBtn?.addEventListener("click", this.open);
    this.closeBtn?.addEventListener("click", this.close);
    this.applyBtn?.addEventListener("click", this.handleApply);
    this.resetBtn?.addEventListener("click", this.handleReset);
    document.addEventListener("keydown", this.handleKeyDown);
  }

  open() {
    if (!this.panel) return;
    clearTimeout(this._hideTimeout);

    this.panel.classList.remove("hidden");
    requestAnimationFrame(() => {
      this.panel.classList.remove("opacity-0", "pointer-events-none");
      this.panel.classList.add("opacity-100");
    });

    document.body.classList.add("overflow-hidden");
  }

  close() {
    if (!this.panel) return;
    clearTimeout(this._hideTimeout);

    this.panel.classList.remove("opacity-100");
    this.panel.classList.add("opacity-0", "pointer-events-none");
    document.body.classList.remove("overflow-hidden");

    this._hideTimeout = setTimeout(() => {
      if (this.panel.classList.contains("opacity-0")) {
        this.panel.classList.add("hidden");
      }
    }, this.transitionDuration);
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
      this.panel.classList.contains("opacity-100")
    ) {
      this.close();
    }
  }
}