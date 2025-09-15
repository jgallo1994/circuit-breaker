import { DomainError } from './DomainError';

export class CircuitBreakerOpenError extends DomainError {
  constructor(service: string) {
    super(
      `Circuit breaker is OPEN for service: ${service}`,
      'CIRCUIT_BREAKER_OPEN',
      { service }
    );
  }
}
