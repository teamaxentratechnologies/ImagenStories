import { ApiResult, BaseRecord, CollectionName, MockDatabaseSchema } from '../../types/database';

export type CollectionItem<K extends CollectionName> =
  MockDatabaseSchema[K] extends Array<infer Item> ? Item & BaseRecord : never;

export interface IMockDbRepository {
  list<K extends CollectionName>(
    db: MockDatabaseSchema,
    collection: K
  ): ApiResult<CollectionItem<K>[]>;
  getById<K extends CollectionName>(
    db: MockDatabaseSchema,
    collection: K,
    id: string
  ): ApiResult<CollectionItem<K>>;
  create<K extends CollectionName>(
    db: MockDatabaseSchema,
    collection: K,
    record: CollectionItem<K>
  ): ApiResult<{ db: MockDatabaseSchema; record: CollectionItem<K> }>;
  update<K extends CollectionName>(
    db: MockDatabaseSchema,
    collection: K,
    id: string,
    patch: Partial<Omit<CollectionItem<K>, 'id' | 'createdAt' | 'isDemoData'>>
  ): ApiResult<{ db: MockDatabaseSchema; record: CollectionItem<K> }>;
  remove<K extends CollectionName>(
    db: MockDatabaseSchema,
    collection: K,
    id: string
  ): ApiResult<{ db: MockDatabaseSchema; removedId: string }>;
}
