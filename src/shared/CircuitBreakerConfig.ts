import { CircuitBreaker } from '../infrastructure/circuit-breaker/CircuitBreaker';

export interface ICircuitBreakerConfig {
  threshold: number;
  timeout: number;
}

export class CircuitBreakerConfig {
  static create(config: ICircuitBreakerConfig): CircuitBreaker {
    return new CircuitBreaker(config.threshold, config.timeout);
  }

  static default(): CircuitBreaker {
    return new CircuitBreaker(3, 5000);
  }

  static strict(): CircuitBreaker {
    return new CircuitBreaker(2, 3000);
  }

  static lenient(): CircuitBreaker {
    return new CircuitBreaker(5, 10000);
  }
}
