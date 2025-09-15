export interface ICircuitBreaker {
  execute<T>(operation: () => Promise<T>): Promise<T>;
  executeWithFallback<T>(operations: (() => Promise<T>)[]): Promise<T>;
  getState(): string;
  getFailureCount(): number;
  getLastFailureTime(): Date | null;
  reset(): void;
}
