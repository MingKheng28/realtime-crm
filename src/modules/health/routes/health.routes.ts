import { Router } from 'express';

import { HealthController } from '../controllers/health.controller';

const router = Router();

const health_controller = new HealthController();

/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: Health check API
 *     tags:
 *       - Health
 *     responses:
 *       200:
 *         description: Health check success
 */
router.get('/', health_controller.get_health);

export default router;