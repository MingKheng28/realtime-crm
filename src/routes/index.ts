import { Router } from 'express';

import health_routes from '../modules/health/routes/health.routes';

const router = Router();

router.use('/health', health_routes);

export default router;