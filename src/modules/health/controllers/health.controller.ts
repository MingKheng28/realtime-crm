import { Request, Response } from 'express';

import { success_response } from '../../../common/utils/api_response';
import { HealthService } from '../services/health.service';

const health_service = new HealthService();

export class HealthController {
  public get_health = async (
    _request: Request,
    response: Response,
  ): Promise<void> => {
    const health_data = health_service.get_health_status();

    response.status(200).json(
      success_response('Health check success', health_data),
    );
  };
}