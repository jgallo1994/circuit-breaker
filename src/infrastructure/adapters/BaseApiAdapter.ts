import { IHttpClient } from '../interfaces/IHttpClient';

export interface IApiAdapterConfig {
  baseUrl: string;
  fallbackUrl: string;
}

export interface IApiAdapter {
  execute(params?: any): Promise<any>;
  getAdapterInfo(): string;
  processResponse(response: any): any;
}

export abstract class BaseApiAdapter implements IApiAdapter {
  protected baseUrl: string;
  protected fallbackUrl: string;

  constructor(
    protected httpClient: IHttpClient,
    protected config: IApiAdapterConfig
  ) {
    this.baseUrl = config.baseUrl;
    this.fallbackUrl = config.fallbackUrl;
  }

  protected async executeWithFallback(): Promise<any> {
    const operations = this.createFallbackOperations();
    
    console.log(`🚀 ${this.constructor.name}: Executing with ${operations.length} available URLs`);
    console.log(`📡 Primary URL: ${this.baseUrl}`);
    console.log(`📡 Fallback URL: ${this.fallbackUrl}`);

    return await this.httpClient.executeWithFallback(operations);
  }

  private createFallbackOperations(): (() => Promise<any>)[] {
    return [
      () => this.fetchFromUrl(this.buildEndpointUrl()),
      () => this.fetchFromUrl(this.buildFallbackUrl())
    ];
  }

  private async fetchFromUrl(url: string): Promise<any> {
    console.log(`🌐 ${this.constructor.name}: Fetching from ${url}`);
    const response = await this.httpClient.get<any>(url);
    return response;
  }

  private buildFallbackUrl(): string {
    return this.fallbackUrl + this.getEndpointPath();
  }

  public abstract execute(params?: any): Promise<any>;

  public abstract processResponse(response: any): any;

  public abstract getAdapterInfo(): string;

  protected abstract buildEndpointUrl(params?: any): string;

  protected abstract getEndpointPath(): string;
}
