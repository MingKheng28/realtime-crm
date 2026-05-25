import { NextFunction, Request, Response } from 'express';

import { error_response } from '../common/utils/api_response';
import { AppError } from '../exceptions/app_error';

export const error_middleware = (
  error: Error,
  _request: Request,
  response: Response,
  _next: NextFunction,
): void => {
  if (error instanceof AppError) {
    response.status(error.status_code).json(
      error_response(error.message, error.errors),
    );

    return;
  }

  response.status(500).json(
    error_response('Internal server error'),
  );
};