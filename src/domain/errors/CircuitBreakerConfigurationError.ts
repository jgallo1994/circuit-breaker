import { DomainError } from './DomainError';

export class CircuitBreakerConfigurationError extends DomainError {
  constructor(message: string, details?: any) {
    super(message, 'CIRCUIT_BREAKER_CONFIG_ERROR', details);
    this.name = 'CircuitBreakerConfigurationError';
  }

  public static invalidThreshold(threshold: number): CircuitBreakerConfigurationError {
    return new CircuitBreakerConfigurationError(
      `Invalid threshold value: ${threshold}. Must be a positive integer between 1 and 10`,
      { threshold, min: 1, max: 10 }
    );
  }

  public static invalidTimeout(timeoutMs: number): CircuitBreakerConfigurationError {
    return new CircuitBreakerConfigurationError(
      `Invalid timeout value: ${timeoutMs}ms. Must be between 1000ms and 60000ms`,
      { timeoutMs, min: 1000, max: 60000 }
    );
  }

  public static thresholdTooHigh(threshold: number): CircuitBreakerConfigurationError {
    return new CircuitBreakerConfigurationError(
      `Threshold ${threshold} is too high. Maximum allowed is 10 to maintain system responsiveness`,
      { threshold, max: 10 }
    );
  }

  public static timeoutTooLow(timeoutMs: number): CircuitBreakerConfigurationError {
    return new CircuitBreakerConfigurationError(
      `Timeout ${timeoutMs}ms is too low. Minimum allowed is 1000ms (1 second)`,
      { timeoutMs, min: 1000 }
    );
  }

  public static timeoutTooHigh(timeoutMs: number): CircuitBreakerConfigurationError {
    return new CircuitBreakerConfigurationError(
      `Timeout ${timeoutMs}ms is too high. Maximum allowed is 60000ms (1 minute)`,
      { timeoutMs, max: 60000 }
    );
  }
}
