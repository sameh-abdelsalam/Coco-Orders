let phone = false;
let darkDevice = false;

export function setPhone(value: boolean): void {
  phone = value;
}

export function setDarkDevice(value: boolean): void {
  darkDevice = value;
}

window.matchMedia = (query: string): MediaQueryList => ({
  matches: query.includes("prefers-color-scheme: dark") ? darkDevice : phone,
  media: query,
  onchange: null,
  addEventListener: () => undefined,
  removeEventListener: () => undefined,
  addListener: () => undefined,
  removeListener: () => undefined,
  dispatchEvent: () => false,
});
