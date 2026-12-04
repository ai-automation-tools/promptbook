import type { Theme } from '../hooks/useTheme';

/**
 * The suite embed contract, v2: opened as `?embed=1` inside a frame (a Project
 * Hub tab, the suite shell), the app hides the chrome the shell replaces (brand
 * mark, source bar, Light | Dark switch), tells the shell when it's ready and
 * where it is, and takes the shell's theme. Standalone, `?embed=1` does nothing.
 *
 * v2 adds `key`: the shell's shortcuts (Alt+S, Alt+0…9) pressed in here go to
 * the shell, so they work wherever the keyboard focus is.
 *
 * Messages carry `suite: 1` and `contract: 2`. Which pages may be the parent at
 * all is decided by the server (FRAME_ANCESTORS → CSP frame-ancestors), so the
 * app talks only to `window.parent`: it posts with `'*'` and accepts nothing but
 * messages whose source is its parent.
 */
const CONTRACT = 2;

export const EMBED: boolean =
  window.parent !== window && new URLSearchParams(window.location.search).get('embed') === '1';

type ShellMessage =
  | { type: 'ready'; app: 'promptbook' }
  | { type: 'route'; path: string }
  | { type: 'key'; key: string };

export function tellShell(msg: ShellMessage) {
  if (EMBED) window.parent.postMessage({ suite: 1, contract: CONTRACT, ...msg }, '*');
}

/** Calls `apply` with each theme the shell sends; returns the unsubscribe. */
export function onShellTheme(apply: (theme: Theme) => void) {
  if (!EMBED) return () => {};
  const listener = (e: MessageEvent) => {
    const d = e.data as { suite?: unknown; type?: unknown; value?: unknown } | null;
    if (e.source !== window.parent || d?.suite !== 1 || d.type !== 'theme') return;
    if (d.value === 'light' || d.value === 'dark') apply(d.value);
  };
  window.addEventListener('message', listener);
  return () => window.removeEventListener('message', listener);
}

/** The shell shortcut in a key press (Alt+S → 's', Alt+0…9 → the digit), or null. */
export function shellKey(e: Pick<KeyboardEvent, 'altKey' | 'ctrlKey' | 'metaKey' | 'shiftKey' | 'code'>): string | null {
  if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return null;
  if (e.code === 'KeyS') return 's';
  return /^Digit\d$/.test(e.code) ? e.code.slice(5) : null;
}

/** Sends the shell its shortcuts instead of letting the frame swallow them; returns the unsubscribe. */
export function forwardShellKeys() {
  if (!EMBED) return () => {};
  const listener = (e: KeyboardEvent) => {
    const key = shellKey(e);
    if (!key) return;
    e.preventDefault();
    tellShell({ type: 'key', key });
  };
  window.addEventListener('keydown', listener);
  return () => window.removeEventListener('keydown', listener);
}
