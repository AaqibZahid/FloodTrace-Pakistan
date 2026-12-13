import { setOverlayEntries } from './worldOverlay.js';

const collections = new WeakMap();
const records = new WeakMap();
let nextSource = 0;

/** Add a scene marker whose text uses the shared overlay and follows its lifetime. */
export function addWorldTextEntity(viewer, { worldText, ...options }, publish = setOverlayEntries) {
  const entity = viewer.entities.add(options);
  if (!worldText) return entity;
  let state = collections.get(viewer.entities);
  if (!state) {
    state = { source: `floodtrace-markers-${++nextSource}`, entries: new Map(), publish };
    state.refresh = () => state.publish(state.source, [...state.entries.values()], { moving: true });
    viewer.entities.collectionChanged?.addEventListener((_collection, _added, removed) => {
      let changed = false;
      for (const removedEntity of removed) changed = state.entries.delete(removedEntity) || changed;
      if (changed) state.refresh();
    });
    collections.set(viewer.entities, state);
  }
  const entry = {
    id: String(entity.id),
    position: () => entity.isShowing === false || entity.show === false
      ? null
      : entity.position?.getValue?.(viewer.clock?.currentTime) ?? entity.position,
    variant: 'label',
    accent: worldText.accent || '#fafafa',
    distance: { near: 0, far: 5_000_000 },
  };
  state.entries.set(entity, entry);
  records.set(entity, { state, entry });
  setWorldText(entity, worldText.text);
  return entity;
}

/** Update mutable marker copy without recreating its entity or position getter. */
export function setWorldText(entity, text) {
  const record = records.get(entity);
  if (!record || !record.state.entries.has(entity)) return;
  const [title, ...details] = String(text ?? '').split('\n');
  Object.assign(record.entry, { title, details });
  record.state.refresh();
}
