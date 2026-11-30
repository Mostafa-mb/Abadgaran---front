export class DesktopFilterComponent {
  constructor({
    containerId = "desktopFilter-section",
    searchInputSelector = 'input[type="text"]',
    checkboxSelector = ".category-filter-checkbox",
    debounceMs = 150,
    onChange = null,
  } = {}) {
    this.container = document.getElementById(containerId);
    this.searchInput =
      this.container?.querySelector(searchInputSelector) || null;
    this.checkboxSelector = checkboxSelector;
    this.debounceMs = debounceMs;
    this.onChange = onChange;

    this.checkboxes = this.container
      ? Array.from(this.container.querySelectorAll(this.checkboxSelector))
      : [];

    this.debounceTimer = null;
    this.handleInput = this.handleInput.bind(this);
    this.handleCheckboxChange = this.handleCheckboxChange.bind(this);

    this.bindEvents();
  }

  bindEvents() {
    this.searchInput?.addEventListener("input", this.handleInput);
    this.checkboxes.forEach((cb) => {
      cb.addEventListener("change", this.handleCheckboxChange);
    });
  }

  handleInput() {
    clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.emitChange();
    }, this.debounceMs);
  }

  handleCheckboxChange() {
    this.emitChange();
  }

  getState() {
    const search = this.searchInput ? this.searchInput.value.trim() : "";
    const categories = this.checkboxes
      .filter((cb) => cb.checked)
      .map((cb) => cb.value);

    return { search, categories };
  }

  reset({ triggerCallback = true } = {}) {
    if (this.searchInput) {
      this.searchInput.value = "";
    }
    this.checkboxes.forEach((cb) => {
      cb.checked = false;
    });

    if (triggerCallback) {
      this.emitChange();
    }
  }

  emitChange() {
    if (typeof this.onChange === "function") {
      this.onChange(this.getState());
    }
  }
}
