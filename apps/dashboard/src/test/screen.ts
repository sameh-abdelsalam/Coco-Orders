let phone = false;

export function setPhone(value: boolean): void {
  phone = value;
}

window.matchMedia = (query: string): MediaQueryList => ({
  matches: phone,
  media: query,
  onchange: null,
  addEventListener: () => undefined,
  removeEventListener: () => undefined,
  addListener: () => undefined,
  removeListener: () => undefined,
  dispatchEvent: () => false,
});
