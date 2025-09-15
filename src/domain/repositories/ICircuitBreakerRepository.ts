export interface ICircuitBreakerRepository {
  execute<T>(operation: () => Promise<T>): Promise<T>;
  executeWithFallback<T>(operations: (() => Promise<T>)[]): Promise<T>;
  getState(): string;
  getFailureCount(): number;
  reset(): void;
}
