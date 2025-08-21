import { AsyncLocalStorage } from 'async_hooks';
import { DataSource } from 'typeorm';

type TenantStore = {
  dataSource: DataSource;
};

const als = new AsyncLocalStorage<TenantStore>();

export class TenantContext {
  static runWithDataSource<T>(dataSource: DataSource, callback: () => T): T {
    return als.run({ dataSource }, callback);
  }

  static getDataSource(): DataSource {
    const store = als.getStore();
    if (!store || !store.dataSource) {
      throw new Error('TenantContext not initialized for this request.');
    }
    return store.dataSource;
  }
}
