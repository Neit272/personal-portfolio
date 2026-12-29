export type ColorScheme = "light" | "dark";

const STORAGE_KEY = "color-scheme";

export function getStoredScheme(): ColorScheme | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export function getSystemScheme(): ColorScheme {
  if (typeof window === "undefined" || !window.matchMedia) {
    return "light";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function getEffectiveScheme(): ColorScheme {
  return getStoredScheme() ?? getSystemScheme();
}

export function applyColorScheme(stored: ColorScheme | null): ColorScheme {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", stored ?? "light dark");
  }
  const effective = stored ?? getSystemScheme();
  document.documentElement.dataset.theme = effective;
  return effective;
}

export function toggleColorScheme(): ColorScheme {
  const currentEffective = getEffectiveScheme();
  const target: ColorScheme = currentEffective === "dark" ? "light" : "dark";
  const system = getSystemScheme();

  const nextStored: ColorScheme | null = target === system ? null : target;
  try {
    if (nextStored === null) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, nextStored);
    }
  } catch {
    // Storage may be blocked; still apply the theme for this session.
  }

  return applyColorScheme(nextStored);
}
