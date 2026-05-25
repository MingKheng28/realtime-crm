import { Request, Response, NextFunction } from 'express';
import { user_filter_schema, pagination_schema } from '../dtos/user.dto';

export const validate_user_filter = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const query = {
      ...req.query,
      page: req.query.page,
      limit: req.query.limit,
      sort_by: req.query.sort_by,
      sort_order: req.query.sort_order,
    };
    pagination_schema.parse(query);
    user_filter_schema.parse(req.query);
    next();
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      data: null,
      errors: error instanceof Error ? [error.message] : ['Invalid input'],
    });
  }
};
