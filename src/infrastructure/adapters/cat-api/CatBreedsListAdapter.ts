import { IHttpClient } from '../../interfaces/IHttpClient';
import { IApiAdapterConfig } from '../BaseApiAdapter';
import { ICatBreedsListResponse } from './responses/ICatBreedsListResponse';
import { BaseApiAdapter } from '../BaseApiAdapter';
import { ExternalServiceError } from '../../../domain/errors/ExternalServiceError';

export class CatBreedsListAdapter extends BaseApiAdapter {
  constructor(
    httpClient: IHttpClient,
    config: IApiAdapterConfig
  ) {
    super(httpClient, config);
  }

  public async execute(_params?: any): Promise<string[]> {
    const response = await this.executeWithFallback();
    return this.processResponse(response);
  }

  public processResponse(response: ICatBreedsListResponse): string[] {
    if (response.status !== 'success') {
      throw new ExternalServiceError('cat-service', undefined, 'API response indicates failure for cat breeds list');
    }
    return Object.keys(response.message);
  }

  public getAdapterInfo(): string {
    return 'Cat Breeds List API';
  }

  protected buildEndpointUrl(_params?: any): string {
    return `${this.baseUrl}${this.getEndpointPath()}`;
  }

  protected getEndpointPath(): string {
    return '/breeds';
  }
}
