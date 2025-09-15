import { Router } from 'express';
import { CircuitBreaker } from '../../infrastructure/circuit-breaker/CircuitBreaker';
import { ResponseHandler } from '../middleware/ResponseHandler';

export class CircuitBreakerRoutes {
  private router: Router;
  private circuitBreaker: CircuitBreaker;

  constructor(circuitBreaker: CircuitBreaker) {
    this.router = Router();
    this.circuitBreaker = circuitBreaker;
    this.setupRoutes();
  }

  private setupRoutes(): void {
              // GET /api/circuit-breaker/status - Get Circuit Breaker status
              this.router.get('/status', (req, res) => {
                const status = {
                  state: this.circuitBreaker.getState(),
                  failureCount: this.circuitBreaker.getFailureCount(),
                  lastFailureTime: this.circuitBreaker.getLastFailureTime(),
                  timestamp: new Date().toISOString()
                };

                ResponseHandler.success(res, status);
              });
  }

  public getRouter(): Router {
    return this.router;
  }
}
