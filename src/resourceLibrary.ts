import type { Resource } from './types';

export const RESOURCE_FOLDERS = ['PPTs', 'Hands-on', 'PDF Guides', 'Books'] as const;
export function resourceFolder(resource: Pick<Resource, 'kind' | 'category'>): string {
  if (RESOURCE_FOLDERS.some(folder => folder === resource.category)) return resource.category!;
  const kind=resource.kind.toLowerCase();
  if (kind.includes('presentation') || kind.includes('ppt')) return 'PPTs';
  if (kind.includes('hands')) return 'Hands-on';
  if (kind.includes('book')) return 'Books';
  return 'PDF Guides';
}
