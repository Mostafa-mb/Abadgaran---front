export class MobileSortComponent {
  constructor({
    panelId = "product-sort",
    openBtnId = "sort-btn",
    closeBtnId = "sorting-close-btn",
    overlayId = "overlay",
    optionSelector = "[data-sort-option]",
    currentLabelSelector = "[data-sort-current]",
    defaultValue = "default",
    onChange = null,
  } = {}) {
    this.panel = document.getElementById(panelId);
    this.openBtn = document.getElementById(openBtnId);
    this.closeBtn = document.getElementById(closeBtnId);
    this.overlay = overlayId ? document.getElementById(overlayId) : null;
    this.optionSelector = optionSelector;
    this.currentLabelEl = document.querySelector(currentLabelSelector);
    this.onChange = onChange;

    this.options = this.panel
      ? Array.from(this.panel.querySelectorAll(this.optionSelector))
      : [];
    this.currentValue = defaultValue;
    this.currentLabel = "";

    this.open = this.open.bind(this);
    this.close = this.close.bind(this);
    this.handleOptionClick = this.handleOptionClick.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);

    this.initState();
    this.bindEvents();
  }

  initState() {
    if (!this.panel) return;
    this.panel.classList.remove("translate-y-0");
    this.panel.classList.add("translate-y-full");
    this.overlay?.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
    this.setActiveOption(this.currentValue, { triggerCallback: false });
  }

  bindEvents() {
    this.openBtn?.addEventListener("click", this.open);
    this.closeBtn?.addEventListener("click", this.close);
    this.overlay?.addEventListener("click", this.close);
    this.options.forEach((opt) => {
      opt.addEventListener("click", this.handleOptionClick);
    });
    document.addEventListener("keydown", this.handleKeyDown);
  }

  open() {
    if (!this.panel) return;
    this.overlay?.classList.remove("hidden");
    requestAnimationFrame(() => {
      this.panel.classList.remove("translate-y-full");
      this.panel.classList.add("translate-y-0");
    });
    document.body.classList.add("overflow-hidden");
  }

  close() {
    if (!this.panel) return;
    this.panel.classList.remove("translate-y-0");
    this.panel.classList.add("translate-y-full");
    this.overlay?.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }

  handleOptionClick(event) {
    const btn = event.currentTarget;
    const value = btn.dataset.sortValue;
    if (!value) return;

    this.setActiveOption(value, { triggerCallback: true });
    this.close();
  }

  setActiveOption(value, { triggerCallback = true } = {}) {
    let matchedLabel = "";

    this.options.forEach((opt) => {
      const isSelected = opt.dataset.sortValue === value;
      const checkEl = opt.querySelector("[data-sort-check]");
      const labelText = opt.querySelector("span")?.textContent?.trim() || "";

      if (isSelected) {
        matchedLabel = labelText;
        opt.classList.add("text-AbaSecondary", "font-textBold", "bg-AbaPrimary/15");
        opt.classList.remove("text-gray-700", "hover:bg-gray-50");
        checkEl?.classList.remove("hidden");
        checkEl?.classList.add("flex");
      } else {
        opt.classList.remove("text-AbaSecondary", "font-textBold", "bg-AbaPrimary/15");
        opt.classList.add("text-gray-700", "hover:bg-gray-50");
        checkEl?.classList.add("hidden");
        checkEl?.classList.remove("flex");
      }
    });

    this.currentValue = value;
    this.currentLabel = matchedLabel;

    if (this.currentLabelEl && matchedLabel) {
      this.currentLabelEl.textContent = matchedLabel;
    }

    if (triggerCallback && typeof this.onChange === "function") {
      this.onChange({ value: this.currentValue, label: this.currentLabel });
    }
  }

  getCurrentSort() {
    return {
      value: this.currentValue,
      label: this.currentLabel,
    };
  }

  handleKeyDown(e) {
    if (
      e.key === "Escape" &&
      this.panel &&
      this.panel.classList.contains("translate-y-0")
    ) {
      this.close();
    }
  }
}