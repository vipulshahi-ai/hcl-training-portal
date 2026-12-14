// Each student workspace owns a cache. Nothing persists to disk or another login.
export class PdfCache {
  private entries = new Map<string, { promise: Promise<Blob>; bytes: number }>();
  private total = 0;
  constructor(private limit = 32 * 1024 * 1024) {}

  get(key: string, fetchPdf: () => Promise<Blob>): Promise<Blob> {
    const existing = this.entries.get(key);
    if (existing) {
      this.entries.delete(key);
      this.entries.set(key, existing);
      return existing.promise;
    }
    const entry = { promise: Promise.resolve().then(fetchPdf), bytes: 0 };
    this.entries.set(key, entry);
    entry.promise = entry.promise.then(blob => {
      if (this.entries.get(key) !== entry) return blob;
      entry.bytes = blob.size;
      this.total += blob.size;
      for (const [oldKey, old] of this.entries) {
        if (this.total <= this.limit) break;
        this.entries.delete(oldKey);
        this.total -= old.bytes;
      }
      return blob;
    }, error => {
      if (this.entries.get(key) === entry) this.entries.delete(key);
      throw error;
    });
    return entry.promise;
  }

  clear() { this.entries.clear(); this.total = 0; }
}
