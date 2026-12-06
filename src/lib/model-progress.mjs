// Project completion is independent of the selected timeline node.
export function modelProgress(generation, modelColor = '#9296b2') {
  if (generation === 1 || generation === 3) {
    return { key: 'completed', label: '已完成', color: '#6ee7b7', dash: '' };
  }
  if (generation === 2) {
    return { key: 'skipped', label: '已跳过', color: '#adb2c4', dash: '4 3' };
  }
  return { key: 'planned', label: '待开展', color: modelColor, dash: '' };
}
