export interface IHttpClientRepository {
  get<T>(url: string): Promise<T>;
  post<T>(url: string, data?: any): Promise<T>;
  put<T>(url: string, data?: any): Promise<T>;
  delete<T>(url: string): Promise<T>;
  executeWithFallback<T>(operations: (() => Promise<T>)[]): Promise<T>;
}
