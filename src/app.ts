import compression from 'compression';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import swagger_ui from 'swagger-ui-express';

import { swagger_specification } from './config/swagger.config';
import { error_middleware } from './middlewares/error.middleware';
import { logger_middleware } from './middlewares/logger.middleware';
import { not_found_middleware } from './middlewares/not_found.middleware';
import routes from './routes';

const app = express();

app.use(logger_middleware);

app.use(cors());
app.use(helmet());
app.use(compression());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  '/api/docs',
  swagger_ui.serve,
  swagger_ui.setup(swagger_specification),
);

app.use('/api', routes);

app.use(not_found_middleware);

app.use(error_middleware);

export default app;