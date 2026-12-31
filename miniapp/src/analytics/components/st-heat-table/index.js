Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  properties: {
    wide: { type: Boolean, value: false },
    skill: { type: Boolean, value: false },
    columns: { type: Array, value: [] },
    rows: { type: Array, value: [] }
  }
});
