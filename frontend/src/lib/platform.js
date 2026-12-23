// Rilevamento piattaforma per mostrare solo il pulsante Bible Notes giusto:
// Android -> Play Store/test, iPhone/iPad -> PWA iOS, desktop/altri -> entrambi.
export const detectPlatform = (userAgent = "", maxTouchPoints = 0, platform = "") => {
  const ua = String(userAgent);
  if (/Android/i.test(ua)) return "android";
  if (/iPhone|iPad|iPod/i.test(ua)) return "ios";
  // iPad con Safari desktop: UA da Mac ma schermo touch.
  if (/Macintosh/i.test(ua) && maxTouchPoints > 1) return "ios";
  if (/iPhone|iPad|iPod/i.test(String(platform))) return "ios";
  return "other";
};

export const getPlatform = () => {
  if (typeof navigator === "undefined") return "other";
  return detectPlatform(navigator.userAgent, navigator.maxTouchPoints || 0, navigator.platform || "");
};
