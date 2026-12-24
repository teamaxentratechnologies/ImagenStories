import { ApiResult, CollectionName, MockDatabaseSchema } from '../../types/database';
import { CollectionItem } from '../interfaces/mockDbService';
import { mockDbRepository } from './mockDbRepository';

export interface MockRequestOptions {
  /** Optional deterministic simulated delay in milliseconds (defaults to 0). */
  latencyMs?: number;
  /** Optional simulated failure toggle to test UI retry flows. */
  simulateError?: string;
}

export interface IMockStudioService {
  list<K extends CollectionName>(
    db: MockDatabaseSchema,
    collection: K,
    options?: MockRequestOptions
  ): Promise<ApiResult<CollectionItem<K>[]>>;
  getById<K extends CollectionName>(
    db: MockDatabaseSchema,
    collection: K,
    id: string,
    options?: MockRequestOptions
  ): Promise<ApiResult<CollectionItem<K>>>;
  create<K extends CollectionName>(
    db: MockDatabaseSchema,
    collection: K,
    record: CollectionItem<K>,
    options?: MockRequestOptions
  ): Promise<ApiResult<{ db: MockDatabaseSchema; record: CollectionItem<K> }>>;
  update<K extends CollectionName>(
    db: MockDatabaseSchema,
    collection: K,
    id: string,
    patch: Partial<Omit<CollectionItem<K>, 'id' | 'createdAt' | 'isDemoData'>>,
    options?: MockRequestOptions
  ): Promise<ApiResult<{ db: MockDatabaseSchema; record: CollectionItem<K> }>>;
  remove<K extends CollectionName>(
    db: MockDatabaseSchema,
    collection: K,
    id: string,
    options?: MockRequestOptions
  ): Promise<ApiResult<{ db: MockDatabaseSchema; removedId: string }>>;
}

function wait(ms: number): Promise<void> {
  if (!ms || ms <= 0) return Promise.resolve();
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function runWithOptions<T>(
  operation: () => ApiResult<T>,
  options?: MockRequestOptions
): Promise<ApiResult<T>> {
  if (options?.latencyMs && options.latencyMs > 0) {
    await wait(options.latencyMs);
  }
  if (options?.simulateError) {
    return {
      ok: false,
      errorCode: 'SIMULATED_ERROR',
      error: options.simulateError,
    };
  }
  return operation();
}

/**
 * Typed Promise-based mock service facade wrapping mockDbRepository.
 * Supports optional deterministic latency and simulated errors for retry testing
 * without duplicating state or directly accessing browser storage.
 */
export const mockStudioService: IMockStudioService = {
  list: (db, collection, options) =>
    runWithOptions(() => mockDbRepository.list(db, collection), options),
  getById: (db, collection, id, options) =>
    runWithOptions(() => mockDbRepository.getById(db, collection, id), options),
  create: (db, collection, record, options) =>
    runWithOptions(() => mockDbRepository.create(db, collection, record), options),
  update: (db, collection, id, patch, options) =>
    runWithOptions(() => mockDbRepository.update(db, collection, id, patch), options),
  remove: (db, collection, id, options) =>
    runWithOptions(() => mockDbRepository.remove(db, collection, id), options),
};
