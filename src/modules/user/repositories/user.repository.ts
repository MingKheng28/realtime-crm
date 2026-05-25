import { Prisma } from '@prisma/client';
import { prisma } from '../../../libs/prisma';
import { UserFilter } from '../user.types';

export class UserRepository {
  async find_by_id(id: string) {
    return await prisma.users.findUnique({
      where: { id, deleted_at: null },
      select: {
        id: true,
        email: true,
        full_name: true,
        avatar_url: true,
        status: true,
        last_login_at: true,
        created_at: true,
        updated_at: true,
      },
    });
  }

  async find_all(
    filter: UserFilter,
    skip: number,
    take: number,
    sort_by: string,
    sort_order: 'asc' | 'desc',
  ) {
    const where: Prisma.usersWhereInput = {
      deleted_at: null,
    };

    if (filter.search) {
      where.OR = [
        { email: { contains: filter.search, mode: 'insensitive' } },
        { full_name: { contains: filter.search, mode: 'insensitive' } },
      ];
    }

    if (filter.status) {
      where.status = filter.status;
    }

    if (filter.email) {
      where.email = { contains: filter.email, mode: 'insensitive' };
    }

    const [items, total] = await Promise.all([
      prisma.users.findMany({
        where,
        skip,
        take,
        orderBy: { [sort_by]: sort_order },
        select: {
          id: true,
          email: true,
          full_name: true,
          avatar_url: true,
          status: true,
          last_login_at: true,
          created_at: true,
          updated_at: true,
        },
      }),
      prisma.users.count({ where }),
    ]);

    return { items, total };
  }
}
