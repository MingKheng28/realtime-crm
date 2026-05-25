import { Prisma } from '@prisma/client';
import { prisma } from '../../../libs/prisma';
import { CustomerFilter } from '../customer.types';

export class CustomerRepository {
  async create(data: Prisma.customersCreateInput) {
    return await prisma.customers.create({
      data,
    });
  }

  async find_by_id(id: string) {
    return await prisma.customers.findUnique({
      where: { id, deleted_at: null },
    });
  }

  async find_all(
    filter: CustomerFilter,
    skip: number,
    take: number,
    sort_by: string,
    sort_order: 'asc' | 'desc',
  ) {
    const where: Prisma.customersWhereInput = {
      deleted_at: null,
    };

    if (filter.search) {
      where.OR = [
        { full_name: { contains: filter.search, mode: 'insensitive' } },
        { email: { contains: filter.search, mode: 'insensitive' } },
        { phone_number: { contains: filter.search, mode: 'insensitive' } },
        { company_name: { contains: filter.search, mode: 'insensitive' } },
      ];
    }

    if (filter.status) {
      where.status = filter.status;
    }

    if (filter.email) {
      where.email = { contains: filter.email, mode: 'insensitive' };
    }

    if (filter.phone_number) {
      where.phone_number = { contains: filter.phone_number, mode: 'insensitive' };
    }

    const [items, total] = await Promise.all([
      prisma.customers.findMany({
        where,
        skip,
        take,
        orderBy: { [sort_by]: sort_order },
      }),
      prisma.customers.count({ where }),
    ]);

    return { items, total };
  }

  async update(id: string, data: Prisma.customersUpdateInput) {
    return await prisma.customers.update({
      where: { id, deleted_at: null },
      data,
    });
  }

  async soft_delete(id: string) {
    return await prisma.customers.update({
      where: { id, deleted_at: null },
      data: { deleted_at: new Date() },
    });
  }

  async check_email_exists(email: string, exclude_id?: string) {
    return await prisma.customers.findFirst({
      where: {
        email,
        deleted_at: null,
        ...(exclude_id && { id: { not: exclude_id } }),
      },
    });
  }

  async check_phone_number_exists(phone_number: string, exclude_id?: string) {
    return await prisma.customers.findFirst({
      where: {
        phone_number,
        deleted_at: null,
        ...(exclude_id && { id: { not: exclude_id } }),
      },
    });
  }
}
