// Lets the hero tech icons drive the Projects section's tag filter without
// lifting its state into App: the icon fires an event, Projects listens.
const EVENT = "projects:filter";

export const showProjectsFor = (tag: string) =>
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: tag }));

export const onProjectFilter = (handler: (tag: string) => void) => {
  const listener = (e: Event) => handler((e as CustomEvent<string>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
};
