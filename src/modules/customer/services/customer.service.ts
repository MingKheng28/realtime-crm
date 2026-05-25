import { Prisma, customer_status_enum } from '@prisma/client';
import { prisma } from '../../../libs/prisma';
import { CustomerRepository } from '../repositories/customer.repository';
import { CustomerDto, CreateCustomerRequest, UpdateCustomerRequest } from '../customer.types';
import { NotFoundError } from '../../../exceptions/not_found_error';

export class CustomerService {
  private repository: CustomerRepository;

  constructor() {
    this.repository = new CustomerRepository();
  }

  async create_customer(
    data: CreateCustomerRequest,
    user_id: string,
    ip_address?: string,
    user_agent?: string,
  ): Promise<CustomerDto> {
    if (data.email) {
      const existing_email = await this.repository.check_email_exists(data.email);
      if (existing_email) {
        throw new Error('Email already exists');
      }
    }

    if (data.phone_number) {
      const existing_phone = await this.repository.check_phone_number_exists(
        data.phone_number,
      );
      if (existing_phone) {
        throw new Error('Phone number already exists');
      }
    }

    const customer = await this.repository.create({
      full_name: data.full_name,
      email: data.email || null,
      phone_number: data.phone_number || null,
      company_name: data.company_name || null,
      notes: data.notes || null,
      status: data.status || customer_status_enum.LEAD,
      created_by: user_id,
      updated_by: user_id,
    } as any);

    await this.log_activity(
      user_id,
      'CREATE_CUSTOMER',
      'CUSTOMER',
      customer.id,
      null,
      { full_name: customer.full_name, status: customer.status },
      ip_address,
      user_agent,
    );

    return this.to_dto(customer);
  }

  async get_customer_by_id(id: string): Promise<CustomerDto> {
    const customer = await this.repository.find_by_id(id);
    if (!customer) {
      throw new NotFoundError('Customer not found');
    }
    return this.to_dto(customer);
  }

  async get_customers(
    search?: string,
    status?: customer_status_enum,
    email?: string,
    phone_number?: string,
    page: number = 1,
    limit: number = 10,
    sort_by: string = 'created_at',
    sort_order: 'asc' | 'desc' = 'desc',
  ) {
    const filter = {
      search,
      status,
      email,
      phone_number,
    };

    const { skip, take } = this.get_pagination(page, limit);

    const result = await this.repository.find_all(
      filter,
      skip,
      take,
      sort_by,
      sort_order,
    );

    return {
      items: result.items.map((item: any) => this.to_dto(item)),
      total: result.total,
      page,
      limit,
      total_pages: Math.ceil(result.total / limit),
    };
  }

  async update_customer(
    id: string,
    data: UpdateCustomerRequest,
    user_id: string,
    ip_address?: string,
    user_agent?: string,
  ): Promise<CustomerDto> {
    const existing = await this.repository.find_by_id(id);
    if (!existing) {
      throw new NotFoundError('Customer not found');
    }

    if (data.email) {
      const existing_email = await this.repository.check_email_exists(
        data.email,
        id,
      );
      if (existing_email) {
        throw new Error('Email already exists');
      }
    }

    if (data.phone_number) {
      const existing_phone = await this.repository.check_phone_number_exists(
        data.phone_number,
        id,
      );
      if (existing_phone) {
        throw new Error('Phone number already exists');
      }
    }

    const old_values = {
      full_name: existing.full_name,
      email: existing.email,
      phone_number: existing.phone_number,
      company_name: existing.company_name,
      notes: existing.notes,
      status: existing.status,
    };

    const updated = await this.repository.update(id, {
      ...(data.full_name && { full_name: data.full_name }),
      ...(data.email !== undefined && { email: data.email || null }),
      ...(data.phone_number !== undefined && {
        phone_number: data.phone_number || null,
      }),
      ...(data.company_name !== undefined && {
        company_name: data.company_name || null,
      }),
      ...(data.notes !== undefined && { notes: data.notes || null }),
      ...(data.status && { status: data.status }),
      updated_by: user_id,
    } as any);

    const new_values = {
      full_name: updated.full_name,
      email: updated.email,
      phone_number: updated.phone_number,
      company_name: updated.company_name,
      notes: updated.notes,
      status: updated.status,
    };

    await this.log_activity(
      user_id,
      'UPDATE_CUSTOMER',
      'CUSTOMER',
      id,
      old_values,
      new_values,
      ip_address,
      user_agent,
    );

    return this.to_dto(updated);
  }

  async delete_customer(
    id: string,
    user_id: string,
    ip_address?: string,
    user_agent?: string,
  ): Promise<void> {
    const existing = await this.repository.find_by_id(id);
    if (!existing) {
      throw new NotFoundError('Customer not found');
    }

    await this.repository.soft_delete(id);

    await this.log_activity(
      user_id,
      'DELETE_CUSTOMER',
      'CUSTOMER',
      id,
      { full_name: existing.full_name, status: existing.status },
      null,
      ip_address,
      user_agent,
    );
  }

  private to_dto(customer: any): CustomerDto {
    return {
      id: customer.id,
      full_name: customer.full_name,
      email: customer.email,
      phone_number: customer.phone_number,
      company_name: customer.company_name,
      notes: customer.notes,
      status: customer.status,
      created_by: customer.created_by,
      updated_by: customer.updated_by,
      created_at: customer.created_at,
      updated_at: customer.updated_at,
    };
  }

  private get_pagination(page: number, limit: number) {
    const skip = (page - 1) * limit;
    return { skip, take: limit };
  }

  private async log_activity(
    actor_user_id: string,
    action: string,
    entity_type: string,
    entity_id: string,
    old_values: any,
    new_values: any,
    ip_address?: string,
    user_agent?: string,
  ) {
    try {
      await prisma.activity_logs.create({
        data: {
          actor_user_id,
          action,
          entity_type,
          entity_id,
          old_values: old_values ? (JSON.stringify(old_values) as any) : null,
          new_values: new_values ? (JSON.stringify(new_values) as any) : null,
          ip_address,
          user_agent,
        },
      });
    } catch (error) {
      console.error('Failed to log activity:', error);
    }
  }
}
