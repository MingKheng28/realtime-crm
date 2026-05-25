import { z } from 'zod';
import { customer_status_enum } from '@prisma/client';

export const create_customer_schema = z.object({
  full_name: z.string().min(1, 'Customer name is required'),
  email: z.string().email('Invalid email format').optional().or(z.literal(null)),
  phone_number: z.string().optional().or(z.literal(null)),
  company_name: z.string().optional().or(z.literal(null)),
  notes: z.string().optional().or(z.literal(null)),
  status: z.enum(['LEAD', 'ACTIVE', 'INACTIVE']).optional(),
});

export const update_customer_schema = z.object({
  full_name: z.string().min(1, 'Customer name is required').optional(),
  email: z.string().email('Invalid email format').optional().or(z.literal(null)),
  phone_number: z.string().optional().or(z.literal(null)),
  company_name: z.string().optional().or(z.literal(null)),
  notes: z.string().optional().or(z.literal(null)),
  status: z.enum(['LEAD', 'ACTIVE', 'INACTIVE']).optional(),
});

export const customer_filter_schema = z.object({
  search: z.string().optional(),
  status: z.enum(['LEAD', 'ACTIVE', 'INACTIVE']).optional(),
  email: z.string().optional(),
  phone_number: z.string().optional(),
});

export const pagination_schema = z.object({
  page: z.coerce.number().min(1).optional(),
  limit: z.coerce.number().min(1).max(100).optional(),
  sort_by: z.string().optional(),
  sort_order: z.enum(['asc', 'desc']).optional(),
});

export type CreateCustomerDto = z.infer<typeof create_customer_schema>;
export type UpdateCustomerDto = z.infer<typeof update_customer_schema>;
export type CustomerFilterDto = z.infer<typeof customer_filter_schema>;
export type PaginationDto = z.infer<typeof pagination_schema>;
