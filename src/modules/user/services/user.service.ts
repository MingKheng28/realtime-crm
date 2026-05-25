import { UserRepository } from '../repositories/user.repository';
import { UserDto, UserFilter } from '../user.types';
import { user_status_enum } from '@prisma/client';
import { NotFoundError } from '../../../exceptions/not_found_error';

export class UserService {
  private repository: UserRepository;

  constructor() {
    this.repository = new UserRepository();
  }

  async get_user_by_id(id: string): Promise<UserDto> {
    const user = await this.repository.find_by_id(id);
    if (!user) {
      throw new NotFoundError('User not found');
    }
    return this.to_dto(user);
  }

  async get_users(
    search?: string,
    status?: user_status_enum,
    email?: string,
    page: number = 1,
    limit: number = 10,
    sort_by: string = 'created_at',
    sort_order: 'asc' | 'desc' = 'desc',
  ) {
    const filter: UserFilter = {
      search,
      status,
      email,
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

  private to_dto(user: any): UserDto {
    return {
      id: user.id,
      email: user.email,
      full_name: user.full_name,
      avatar_url: user.avatar_url,
      status: user.status,
      last_login_at: user.last_login_at,
      created_at: user.created_at,
      updated_at: user.updated_at,
    };
  }

  private get_pagination(page: number, limit: number) {
    const skip = (page - 1) * limit;
    return { skip, take: limit };
  }
}
