import { customer_status_enum } from '../../generated/prisma';

export interface CustomerDto {
  id: string;
  full_name: string;
  email: string | null;
  phone_number: string | null;
  company_name: string | null;
  notes: string | null;
  status: customer_status_enum;
  created_by: string | null;
  updated_by: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface CreateCustomerRequest {
  full_name: string;
  email?: string;
  phone_number?: string;
  company_name?: string;
  notes?: string;
  status?: customer_status_enum;
}

export interface UpdateCustomerRequest {
  full_name?: string;
  email?: string;
  phone_number?: string;
  company_name?: string;
  notes?: string;
  status?: customer_status_enum;
}

export interface CustomerFilter {
  search?: string;
  status?: customer_status_enum;
  email?: string;
  phone_number?: string;
}
