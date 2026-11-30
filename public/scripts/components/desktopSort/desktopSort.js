export class DesktopSortComponent {
  constructor({
    containerId = "desktopSort-section",
    radioSelector = ".desktop-sort-radio",
    defaultValue = "default",
    onChange = null,
  } = {}) {
    this.container = document.getElementById(containerId);
    this.radioSelector = radioSelector;
    this.onChange = onChange;

    this.radios = this.container
      ? Array.from(this.container.querySelectorAll(this.radioSelector))
      : [];

    this.handleChange = this.handleChange.bind(this);

    this.setValue(defaultValue, { triggerCallback: false });
    this.bindEvents();
  }

  bindEvents() {
    this.radios.forEach((radio) => {
      radio.addEventListener("change", this.handleChange);
    });
  }

  handleChange(event) {
    const selected = event.currentTarget;
    const info = this.extractInfo(selected);
    if (typeof this.onChange === "function") {
      this.onChange(info);
    }
  }

  extractInfo(radio) {
    if (!radio) return { value: null, label: "" };
    const labelEl = radio.closest("label")?.querySelector("span:last-child");
    return {
      value: radio.value,
      label: labelEl?.textContent?.trim() || "",
    };
  }

  setValue(value, { triggerCallback = false } = {}) {
    const target = this.radios.find((r) => r.value === value);
    if (!target) return;

    target.checked = true;
    if (triggerCallback && typeof this.onChange === "function") {
      this.onChange(this.extractInfo(target));
    }
  }

  getValue() {
    const checked = this.radios.find((r) => r.checked);
    return this.extractInfo(checked);
  }
}
