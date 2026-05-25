import pino_http from 'pino-http';

import { logger } from '../config/logger.config';

export const logger_middleware = pino_http({
  logger,

  autoLogging: true,

  customSuccessMessage: (request, response) => {
    return `${request.method} ${request.url} ${response.statusCode}`;
  },

  customErrorMessage: (request, response) => {
    return `${request.method} ${request.url} ${response.statusCode}`;
  },

  serializers: {
    req: () => undefined,
    res: () => undefined,
  },
});