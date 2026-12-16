export const LOADING_DELAY_MS = 2000;

export function fakeDelay(ms = LOADING_DELAY_MS) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export async function withDelay<T>(load: () => Promise<T>): Promise<T> {
  await fakeDelay();
  return load();
}
