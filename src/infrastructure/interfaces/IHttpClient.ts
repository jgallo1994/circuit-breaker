export interface IHttpClient {
  get<T>(url: string): Promise<T>;
  post<T>(url: string, data?: any): Promise<T>;
  put<T>(url: string, data?: any): Promise<T>;
  delete<T>(url: string): Promise<T>;
  executeWithFallback<T>(operations: (() => Promise<T>)[]): Promise<T>;
}

export interface IHttpClientConfig {
  timeout?: number;
  headers?: Record<string, string>;
}
