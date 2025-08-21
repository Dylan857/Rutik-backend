import { ObjectLiteral, SelectQueryBuilder } from 'typeorm';

export interface PaginatedResult<T> {
  currentPage: number;
  totalItems: number;
  lastPage: number;
  from: number;
  to: number;
  items: any[];
}

export async function paginateQuery<T extends ObjectLiteral>(
  query: SelectQueryBuilder<T>,
  page: number,
  limit: number,
): Promise<PaginatedResult<T>> {
  const skip = (page - 1) * limit;

  const [items, total] = await query.skip(skip).take(limit).getManyAndCount();

  const from = total === 0 ? 0 : skip + 1;
  const to = skip + items.length;

  return {
    currentPage: page,
    totalItems: total,
    lastPage: Math.ceil(total / limit),
    from,
    to,
    items,
  };
}
