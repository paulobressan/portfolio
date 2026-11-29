import { ref, watch } from "vue";

// The inline script in <head> has already set the class before first paint.
// At build time there is no document, and the toggle renders its icon only after load.
const isDark = ref(!import.meta.env.SSR && document.documentElement.classList.contains("dark"));

if (!import.meta.env.SSR) {
  watch(isDark, (dark) => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Storage blocked: the choice lasts for this visit only.
    }
  });
}

export function useDarkMode() {
  return { isDark, toggleDark: () => (isDark.value = !isDark.value) };
}
