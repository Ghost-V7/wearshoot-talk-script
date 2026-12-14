// Keeps the audience window and the presenter window on the same slide.
export const CHANNEL = "wearshoot-talk-deck";

export type SyncMessage =
  | { type: "state"; index: number }
  | { type: "goto"; index: number }
  | { type: "hello" };

export function openChannel(onMessage: (m: SyncMessage) => void): BroadcastChannel | null {
  if (typeof window === "undefined" || !("BroadcastChannel" in window)) return null;
  const ch = new BroadcastChannel(CHANNEL);
  ch.onmessage = (e: MessageEvent<SyncMessage>) => onMessage(e.data);
  return ch;
}
