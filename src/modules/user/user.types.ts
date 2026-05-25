import { user_status_enum } from '../../generated/prisma';

export interface UserDto {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string | null;
  status: user_status_enum;
  last_login_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface UserFilter {
  search?: string;
  status?: user_status_enum;
  email?: string;
}
