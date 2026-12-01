import './christmas.css';

const START = new Date(2026, 11, 1); // Dec 1, 2026 local time
const END = new Date(2027, 0, 1); // Jan 1, 2027 local time; the theme is off from this moment on
const LIGHT_COLORS = ['#e74c3c', '#f1c40f', '#2ecc71', '#3498db'];
const FLAKES = 60;

export function christmasActive(now = new Date()): boolean {
  return now >= START && now < END;
}

/** Applies the seasonal theme and removes it again if the page is still open when the window ends. */
export function startChristmas(): void {
  if (!christmasActive()) return;
  const root = document.documentElement;
  const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const originalColor = themeColor?.content ?? '';
  root.dataset.theme = 'christmas';
  if (themeColor) themeColor.content = '#0f2a1f';

  const lights = buildLights();
  const snow = matchMedia('(prefers-reduced-motion: reduce)').matches ? undefined : buildSnow();
  document.body.append(lights, ...(snow ? [snow] : []));

  setTimeout(() => {
    delete root.dataset.theme;
    if (themeColor) themeColor.content = originalColor;
    lights.remove();
    snow?.remove();
  }, Math.min(END.getTime() - Date.now(), 2 ** 31 - 1));
}

function buildLights(): HTMLDivElement {
  const el = document.createElement('div');
  el.className = 'xmas-lights';
  el.setAttribute('aria-hidden', 'true');
  const count = Math.max(8, Math.floor(window.innerWidth / 42));
  for (let k = 0; k < count; k++) {
    const bulb = document.createElement('i');
    bulb.style.left = `${(k / (count - 1)) * 100}%`;
    bulb.style.setProperty('--c', LIGHT_COLORS[k % LIGHT_COLORS.length]);
    bulb.style.animationDelay = `${(k % 4) * 0.5}s`;
    el.append(bulb);
  }
  return el;
}

function buildSnow(): HTMLDivElement {
  const el = document.createElement('div');
  el.className = 'xmas-snow';
  el.setAttribute('aria-hidden', 'true');
  for (let k = 0; k < FLAKES; k++) {
    const flake = document.createElement('b');
    const size = 2 + Math.random() * 4;
    flake.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;` +
      `--dx:${Math.random() * 60 - 30}px;animation-duration:${6 + Math.random() * 8}s;` +
      `animation-delay:-${Math.random() * 12}s`;
    el.append(flake);
  }
  return el;
}
