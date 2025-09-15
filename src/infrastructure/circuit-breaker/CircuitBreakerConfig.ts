import { CircuitBreakerConfigurationError } from '../../domain/errors/CircuitBreakerConfigurationError';

export class CircuitBreakerConfig {
  private constructor(
    private readonly _threshold: number,
    private readonly _timeoutMs: number
  ) {
    this.validateThreshold(_threshold);
    this.validateTimeout(_timeoutMs);
  }

  public static create(threshold: number, timeoutMs: number): CircuitBreakerConfig {
    return new CircuitBreakerConfig(threshold, timeoutMs);
  }

  get threshold(): number {
    return this._threshold;
  }

  get timeoutMs(): number {
    return this._timeoutMs;
  }

  public isSensitive(): boolean {
    return this._threshold <= 2;
  }

  public isTolerant(): boolean {
    return this._threshold >= 5;
  }

  public getTimeoutInSeconds(): number {
    return this._timeoutMs / 1000;
  }

  private validateThreshold(threshold: number): void {
    if (!Number.isInteger(threshold) || threshold <= 0) {
      throw CircuitBreakerConfigurationError.invalidThreshold(threshold);
    }

    if (threshold > 10) {
      throw CircuitBreakerConfigurationError.thresholdTooHigh(threshold);
    }
  }

  private validateTimeout(timeoutMs: number): void {
    if (!Number.isInteger(timeoutMs) || timeoutMs <= 0) {
      throw CircuitBreakerConfigurationError.invalidTimeout(timeoutMs);
    }

    if (timeoutMs < 1000) {
      throw CircuitBreakerConfigurationError.timeoutTooLow(timeoutMs);
    }

    if (timeoutMs > 60000) {
      throw CircuitBreakerConfigurationError.timeoutTooHigh(timeoutMs);
    }
  }
}
