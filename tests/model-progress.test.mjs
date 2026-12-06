import test from 'node:test';
import assert from 'node:assert/strict';
import { modelProgress } from '../src/lib/model-progress.mjs';

test('SVM and EEGNet are complete, with MLP skipped between them', () => {
  const stages = [1, 2, 3].map(generation => modelProgress(generation));
  assert.deepEqual(stages.map(stage => stage.label), ['已完成', '已跳过', '已完成']);
  assert.deepEqual(stages.map(stage => stage.key), ['completed', 'skipped', 'completed']);
  assert.deepEqual(stages[0], stages[2]);
  assert.notEqual(stages[1].dash, stages[0].dash);
});

test('later models remain planned with their original colors and solid outlines', () => {
  for (let generation = 4; generation <= 8; generation++) {
    const stage = modelProgress(generation, '#a96fe6');
    assert.equal(stage.label, '待开展');
    assert.equal(stage.color, '#a96fe6');
    assert.equal(stage.dash, '');
  }
});
