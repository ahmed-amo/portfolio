/** Shared motion helpers — respects prefers-reduced-motion */

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Only treat as touch UI when the primary pointer is coarse.
 * Do NOT use maxTouchPoints — Windows laptops report touch even with a mouse.
 */
export function isTouchDevice(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(pointer: coarse)").matches;
}

/** Phone / small tablet — use native scroll, no Lenis / no scroll-pin. */
export function isMobileViewport(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(max-width: 768px)").matches;
}

export type CursorState =
  | "default"
  | "link"
  | "magnetic"
  | "view"
  | "drag"
  | "hidden";

export const CURSOR_EVENT = "portfolio:cursor";

export function setCursorState(state: CursorState, label?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(CURSOR_EVENT, { detail: { state, label } })
  );
}

/** Split text into word/char spans for GSAP (Club SplitText alternative). */
export function splitChars(el: HTMLElement): HTMLSpanElement[] {
  const text = el.textContent || "";
  el.setAttribute("aria-label", text);
  el.textContent = "";
  const chars: HTMLSpanElement[] = [];

  [...text].forEach((ch) => {
    const span = document.createElement("span");
    span.className = "split-char";
    span.style.display = "inline-block";
    span.style.willChange = "transform";
    if (ch === " ") {
      span.innerHTML = "&nbsp;";
      span.setAttribute("aria-hidden", "true");
    } else {
      span.textContent = ch;
      span.setAttribute("aria-hidden", "true");
    }
    el.appendChild(span);
    chars.push(span);
  });

  return chars;
}

export function splitLines(el: HTMLElement): HTMLElement[] {
  const text = el.textContent || "";
  el.setAttribute("aria-label", text);
  const words = text.split(/(\s+)/);
  el.textContent = "";
  const wordSpans: HTMLSpanElement[] = [];

  words.forEach((w) => {
    if (!w) return;
    const span = document.createElement("span");
    span.className = "split-word";
    span.style.display = "inline-block";
    if (w.trim() === "") {
      span.innerHTML = "&nbsp;";
    } else {
      span.textContent = w;
    }
    span.setAttribute("aria-hidden", "true");
    el.appendChild(span);
    wordSpans.push(span);
  });

  return wordSpans;
}

const SCRAMBLE =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*";

export function scrambleText(
  el: HTMLElement,
  finalText: string,
  duration = 1.2
): () => void {
  let frame = 0;
  const total = Math.max(20, Math.floor(duration * 60));
  let raf = 0;
  let cancelled = false;

  const tick = () => {
    if (cancelled) return;
    frame++;
    const progress = frame / total;
    const reveal = Math.floor(progress * finalText.length);
    let out = "";
    for (let i = 0; i < finalText.length; i++) {
      if (finalText[i] === " ") {
        out += " ";
      } else if (i < reveal) {
        out += finalText[i];
      } else {
        out += SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)];
      }
    }
    el.textContent = out;
    if (frame < total) {
      raf = requestAnimationFrame(tick);
    } else {
      el.textContent = finalText;
    }
  };

  raf = requestAnimationFrame(tick);
  return () => {
    cancelled = true;
    cancelAnimationFrame(raf);
    el.textContent = finalText;
  };
}
