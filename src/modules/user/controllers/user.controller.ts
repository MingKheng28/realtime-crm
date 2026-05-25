import { Request, Response, NextFunction } from 'express';
import { UserService } from '../services/user.service';
import { success_response } from '../../../common/utils/response.util';
import { user_status_enum } from '@prisma/client';

export class UserController {
  private service: UserService;

  constructor() {
    this.service = new UserService();
  }

  get_user_by_id = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const user = await this.service.get_user_by_id(id as string);

      res.json(success_response(user, 'User retrieved successfully'));
    } catch (error) {
      next(error);
    }
  };

  get_users = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const search = req.query.search as string | undefined;
      const status = req.query.status as user_status_enum | undefined;
      const email = req.query.email as string | undefined;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const sort_by = (req.query.sort_by as string) || 'created_at';
      const sort_order = (req.query.sort_order as 'asc' | 'desc') || 'desc';

      const result = await this.service.get_users(
        search,
        status,
        email,
        page,
        limit,
        sort_by,
        sort_order,
      );

      res.json(success_response(result, 'Users retrieved successfully'));
    } catch (error) {
      next(error);
    }
  };
}
