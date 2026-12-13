import assert from 'node:assert/strict';
import test from 'node:test';
import { addWorldTextEntity, setWorldText } from './entityWorldText.js';

test('marker text follows movement, visibility, updates and entity removal', () => {
  let onChange;
  let published;
  let position = { x: 1, y: 2, z: 3 };
  const viewer = {
    entities: {
      add: (options) => ({ id: 'marker', ...options }),
      collectionChanged: { addEventListener: (callback) => { onChange = callback; } },
    },
  };
  const entity = addWorldTextEntity(viewer, {
    position: { getValue: () => position },
    worldText: { text: 'Practice unit\nETA: 2m' },
  }, (_source, entries) => { published = entries; });
  assert.equal(entity.label, undefined);
  assert.equal(published[0].title, 'Practice unit');
  position = { x: 4, y: 5, z: 6 };
  assert.deepEqual(published[0].position(), position);
  entity.show = false;
  assert.equal(published[0].position(), null);
  setWorldText(entity, 'Arrived');
  assert.equal(published[0].title, 'Arrived');
  onChange(viewer.entities, [], [entity]);
  assert.deepEqual(published, []);
  setWorldText(entity, 'Must stay removed');
  assert.deepEqual(published, []);
});
