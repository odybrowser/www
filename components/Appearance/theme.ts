export const storageKey = "ody-appearance";
export const morning = 6;
export const evening = 18;

// Resolve before the browser paints or requests the hero background.
export const initialTheme = `(() => {
  let theme;
  try { theme = localStorage.getItem("${storageKey}") } catch {}
  const hour = new Date().getHours();
  document.documentElement.dataset.theme = theme === "light" || theme === "dark"
    ? theme : hour >= ${morning} && hour < ${evening} ? "light" : "dark";
})()`;
