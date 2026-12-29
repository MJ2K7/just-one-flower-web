// Browser equivalent of MeadowSave.cs v1.0.0 (localStorage with .bak checkpoint recovery)
const memoryFallback = new Map<string, string>();
let warned = false;

export const MeadowSave = {
  recovering: false,

  read(key: string): string {
    try {
      const val = window.localStorage.getItem(key);
      if (val !== null) return val;
    } catch (e) {
      if (!warned) {
        warned = true;
        console.warn('Cannot read localStorage meadow data.', e);
      }
    }
    return memoryFallback.get(key) ?? '';
  },

  write(key: string, value: string): boolean {
    const data = value ?? '';
    const prev = this.read(key);
    memoryFallback.set(key, data);
    try {
      // Preserve previous checkpoint unless the run is being retired or we are recovering.
      if (
        key === 'OneFlower.valley.v7' &&
        data.length > 0 &&
        prev.length > 0 &&
        !this.recovering
      ) {
        window.localStorage.setItem(key + '.bak', prev);
        memoryFallback.set(key + '.bak', prev);
      }
      window.localStorage.setItem(key, data);
      if (key === 'OneFlower.valley.v7') this.recovering = false;
      return true;
    } catch (e) {
      if (!warned) {
        warned = true;
        console.warn('Cannot save meadow data to localStorage.', e);
      }
      return false;
    }
  },
};
