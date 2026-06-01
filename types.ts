export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Section extends CosmicObject {
  type: 'sections';
  metadata: {
    name?: string;
    description?: string;
    display_order?: number;
  };
}

export interface DocPage extends CosmicObject {
  type: 'doc-pages';
  metadata: {
    title?: string;
    content?: string;
    section?: Section;
    version?: string;
    page_order?: number;
  };
}

export type ChangeType = 'Added' | 'Changed' | 'Fixed' | 'Removed' | 'Deprecated' | 'Security';

export interface ChangelogEntry extends CosmicObject {
  type: 'changelog-entries';
  metadata: {
    version?: string;
    release_date?: string;
    change_type?: ChangeType | string;
    details?: string;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}