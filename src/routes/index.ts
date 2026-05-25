import { Router } from 'express';

import health_routes from '../modules/health/routes/health.routes';
import customer_routes from '../modules/customer/routes/customer.routes';
import user_routes from '../modules/user/routes/user.routes';

const router = Router();

router.use('/health', health_routes);
router.use('/customers', customer_routes);
router.use('/users', user_routes);

export default router;