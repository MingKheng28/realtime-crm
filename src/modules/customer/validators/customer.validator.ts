import { Request, Response, NextFunction } from 'express';
import {
  create_customer_schema,
  update_customer_schema,
  customer_filter_schema,
  pagination_schema,
} from '../dtos/customer.dto';

export const validate_create_customer = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    create_customer_schema.parse(req.body);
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

export const validate_update_customer = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    update_customer_schema.parse(req.body);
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

export const validate_customer_filter = (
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
    customer_filter_schema.parse(req.query);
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
