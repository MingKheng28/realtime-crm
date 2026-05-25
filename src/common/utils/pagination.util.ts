export interface PaginationParams {
  page?: number;
  limit?: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

export interface PaginationMeta {
  current_page: number;
  per_page: number;
  total_items: number;
  total_pages: number;
  has_next: boolean;
  has_prev: boolean;
}

export interface PaginatedResponse<T> {
  items: T[];
  meta: PaginationMeta;
}

export const get_pagination_params = (params: PaginationParams) => {
  const page = Math.max(1, params.page || 1);
  const limit = Math.min(100, Math.max(1, params.limit || 10));
  const skip = (page - 1) * limit;
  const sort_by = params.sort_by || 'created_at';
  const sort_order = params.sort_order || 'desc';

  return {
    page,
    limit,
    skip,
    sort_by,
    sort_order,
  };
};

export const create_pagination_meta = (
  current_page: number,
  per_page: number,
  total_items: number,
): PaginationMeta => {
  const total_pages = Math.ceil(total_items / per_page);

  return {
    current_page,
    per_page,
    total_items,
    total_pages,
    has_next: current_page < total_pages,
    has_prev: current_page > 1,
  };
};
