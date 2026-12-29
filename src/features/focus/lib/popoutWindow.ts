export type FocusPopoutWindow = {
  window: Window;
  alwaysOnTop: boolean;
};

const POPOUT_WIDTH = 360;
const POPOUT_HEIGHT = 420;
const STYLE_MARKER = "data-lumina-popout-style";

function prepareDocument(target: Document) {
  target.title = "Lumina Habit · Focus timer";
  target.documentElement.lang = document.documentElement.lang;
  target.documentElement.className = document.documentElement.className;
  target.documentElement.style.colorScheme =
    document.documentElement.style.colorScheme;
  target.body.style.margin = "0";

  Array.from(target.head.querySelectorAll(`[${STYLE_MARKER}]`)).forEach(
    (node) => node.remove(),
  );

  Array.from(document.querySelectorAll("style, link[rel='stylesheet']")).forEach(
    (node) => {
      const clone = node.cloneNode(true) as HTMLElement;
      clone.setAttribute(STYLE_MARKER, "");
      target.head.appendChild(clone);
    },
  );
}

/** Opens a small always-on-top window where supported, with a popup fallback. */
export async function openFocusPopout(): Promise<FocusPopoutWindow | null> {
  if (window.documentPictureInPicture) {
    try {
      const pipWindow = await window.documentPictureInPicture.requestWindow({
        width: POPOUT_WIDTH,
        height: POPOUT_HEIGHT,
      });
      prepareDocument(pipWindow.document);

      return { window: pipWindow, alwaysOnTop: true };
    } catch {
      // Fall through to a regular popup if PiP is blocked or unsupported.
    }
  }

  const popup = window.open(
    "",
    "lumina-focus-timer",
    `width=${POPOUT_WIDTH},height=${POPOUT_HEIGHT},resizable=yes`,
  );

  if (!popup) {
    return null;
  }

  prepareDocument(popup.document);

  return { window: popup, alwaysOnTop: false };
}
