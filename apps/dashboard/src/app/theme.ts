// The look is chosen before the first paint by the small script in index.html (no flash on
// refresh). This file only reads what that script chose and saves later changes.
export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "coco.theme";

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function saveTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage blocked (private window): the choice lasts for this visit only.
  }
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}
