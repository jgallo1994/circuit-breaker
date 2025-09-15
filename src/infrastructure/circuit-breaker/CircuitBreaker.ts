import { CircuitBreakerState } from './CircuitBreakerState';
import { ICircuitBreaker } from './ICircuitBreaker';
import { CircuitBreakerOpenError } from '../../domain/errors/CircuitBreakerOpenError';
import { ExternalServiceError } from '../../domain/errors/ExternalServiceError';

export class CircuitBreaker implements ICircuitBreaker {
  private state: CircuitBreakerState;
  private failureCount: number = 0;
  private lastFailureTime: Date | null = null;
  private threshold: number = 5;
  private timeout: number = 10000;
  private halfOpenRequests: number = 0;
  private maxHalfOpenRequests: number = 1;

  constructor(threshold: number, timeout: number) {
    this.threshold = threshold;
    this.timeout = timeout;
    this.state = CircuitBreakerState.CLOSED;
  }

  public async execute<T>(operation: () => Promise<T>): Promise<T> {
    if (this.shouldAllowRequest()) {
      try {
        const result = await operation();
        this.onSuccess();
        return result;
      } catch (error) {
        this.onFailure();
        throw error;
      }
    } else {
      throw new CircuitBreakerOpenError('Circuit breaker is OPEN - request blocked');
    }
  }

  private shouldAllowRequest(): boolean {
    if (this.state.isOpen()) {
      if (this.shouldAttemptReset()) {
        this.state = CircuitBreakerState.HALF_OPEN;
        this.halfOpenRequests = 0;
        return true;
      }
      return false;
    }
    
    if (this.state.isHalfOpen()) {
      if (this.halfOpenRequests < this.maxHalfOpenRequests) {
        this.halfOpenRequests++;
        return true;
      }
      return false;
    }
    
    return true;
  }

  private shouldAttemptReset(): boolean {
    if (this.lastFailureTime === null) return true;
    const now = new Date();
    return (now.getTime() - this.lastFailureTime.getTime()) >= this.timeout;
  }

  private onSuccess(): void {
    const wasHalfOpen = this.state.isHalfOpen();
    this.failureCount = 0;
    this.lastFailureTime = null;
    this.state = CircuitBreakerState.CLOSED;
    this.halfOpenRequests = 0;
    
    if (wasHalfOpen) {
      console.log(`✅ Circuit Breaker: Successfully closed - service recovered`);
    }
  }

  private onFailure(): void {
    this.failureCount++;
    this.lastFailureTime = new Date();
    
    if (this.failureCount >= this.threshold) {
      this.state = CircuitBreakerState.OPEN;
      console.log(`🚨 Circuit Breaker: Opened due to ${this.failureCount} consecutive failures`);
    }
  }

  public getState(): string {
    return this.state.getValue();
  }

  public getFailureCount(): number {
    return this.failureCount;
  }

  public getLastFailureTime(): Date | null {
    return this.lastFailureTime;
  }

  public reset(): void {
    this.state = CircuitBreakerState.CLOSED;
    this.failureCount = 0;
    this.lastFailureTime = null;
  }

  public async executeWithFallback<T>(operations: (() => Promise<T>)[]): Promise<T> {
    if (operations.length === 0) {
      throw new ExternalServiceError('circuit-breaker', undefined, 'No operations provided for fallback execution');
    }

    let lastError: Error | null = null;

    for (let i = 0; i < operations.length; i++) {
      const operation = operations[i];
      const isLastOperation = i === operations.length - 1;

      if (!operation) {
        throw new ExternalServiceError('circuit-breaker', undefined, `Operation at index ${i} is undefined`);
      }

      try {
        // If it's the first operation, use Circuit Breaker normally
        if (i === 0) {
          return await this.execute(operation);
        } else {
          // For fallback operations, execute directly without going through Circuit Breaker
          // This prevents fallback from being blocked by OPEN state
          console.log(`🔄 Circuit Breaker: Attempting fallback operation ${i + 1}/${operations.length}`);
          const result = await operation();
          console.log(`✅ Circuit Breaker: Fallback operation ${i + 1} successful`);
          return result;
        }
      } catch (error) {
        lastError = error as Error;
        console.log(`❌ Circuit Breaker: Operation ${i + 1} failed: ${lastError.message}`);

        // If it's the last operation, throw the error
        if (isLastOperation) {
          console.log(`💥 Circuit Breaker: All operations failed`);
          throw lastError;
        }
      }
    }

    // This should never execute, but TypeScript requires it
    throw lastError || new ExternalServiceError('circuit-breaker', undefined, 'Unknown error in fallback execution');
  }
}
