import { z } from 'zod';
import { user_status_enum } from '@prisma/client';

export const user_filter_schema = z.object({
  search: z.string().optional(),
  status: z.enum(['ACTIVE', 'INACTIVE', 'SUSPENDED']).optional(),
  email: z.string().optional(),
});

export const pagination_schema = z.object({
  page: z.coerce.number().min(1).optional(),
  limit: z.coerce.number().min(1).max(100).optional(),
  sort_by: z.string().optional(),
  sort_order: z.enum(['asc', 'desc']).optional(),
});

export type UserFilterDto = z.infer<typeof user_filter_schema>;
export type PaginationDto = z.infer<typeof pagination_schema>;
