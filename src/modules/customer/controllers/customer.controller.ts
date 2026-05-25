import { Request, Response, NextFunction } from 'express';
import { CustomerService } from '../services/customer.service';
import { success_response, error_response } from '../../../common/utils/response.util';
import { customer_status_enum } from '@prisma/client';

export class CustomerController {
  private service: CustomerService;

  constructor() {
    this.service = new CustomerService();
  }

  create_customer = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user_id = (req.headers['x-user-id'] as string | string[] | undefined) as string || 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';
      const ip_address = req.ip;
      const user_agent = (req.headers['user-agent'] as string | string[] | undefined) as string;

      const customer = await this.service.create_customer(
        req.body,
        user_id,
        ip_address,
        user_agent,
      );

      res.status(201).json(success_response(customer, 'Customer created successfully'));
    } catch (error) {
      next(error);
    }
  };

  get_customer_by_id = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const customer = await this.service.get_customer_by_id(id as string);

      res.json(success_response(customer, 'Customer retrieved successfully'));
    } catch (error) {
      next(error);
    }
  };

  get_customers = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const search = req.query.search as string | undefined;
      const status = req.query.status as customer_status_enum | undefined;
      const email = req.query.email as string | undefined;
      const phone_number = req.query.phone_number as string | undefined;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const sort_by = (req.query.sort_by as string) || 'created_at';
      const sort_order = (req.query.sort_order as 'asc' | 'desc') || 'desc';

      const result = await this.service.get_customers(
        search,
        status,
        email,
        phone_number,
        page,
        limit,
        sort_by,
        sort_order,
      );

      res.json(success_response(result, 'Customers retrieved successfully'));
    } catch (error) {
      next(error);
    }
  };

  update_customer = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const user_id = (req.headers['x-user-id'] as string | string[] | undefined) as string || 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';
      const ip_address = req.ip;
      const user_agent = (req.headers['user-agent'] as string | string[] | undefined) as string;

      const customer = await this.service.update_customer(
        id as string,
        req.body,
        user_id,
        ip_address,
        user_agent,
      );

      res.json(success_response(customer, 'Customer updated successfully'));
    } catch (error) {
      next(error);
    }
  };

  delete_customer = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const user_id = (req.headers['x-user-id'] as string | string[] | undefined) as string || 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';
      const ip_address = req.ip;
      const user_agent = (req.headers['user-agent'] as string | string[] | undefined) as string;

      await this.service.delete_customer(id as string, user_id, ip_address, user_agent);

      res.json(success_response(null, 'Customer deleted successfully'));
    } catch (error) {
      next(error);
    }
  };
}
