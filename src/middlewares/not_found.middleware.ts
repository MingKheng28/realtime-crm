import { NextFunction, Request, Response } from 'express';

import { NotFoundError } from '../exceptions/not_found_error';

export const not_found_middleware = (
  _request: Request,
  _response: Response,
  next: NextFunction,
): void => {
  next(new NotFoundError('Route not found'));
};