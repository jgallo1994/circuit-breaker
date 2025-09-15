export class CircuitBreakerState {
  public static readonly CLOSED = new CircuitBreakerState('closed');
  public static readonly OPEN = new CircuitBreakerState('open');
  public static readonly HALF_OPEN = new CircuitBreakerState('halfOpen');

  private constructor(private readonly value: string) {}

  public getValue(): string {
    return this.value;
  }

  public isClosed(): boolean {
    return this.value === 'closed';
  }

  public isOpen(): boolean {
    return this.value === 'open';
  }

  public isHalfOpen(): boolean {
    return this.value === 'halfOpen';
  }

  public equals(other: CircuitBreakerState): boolean {
    return this.value === other.value;
  }

  public toString(): string {
    return this.value.toUpperCase();
  }
}
