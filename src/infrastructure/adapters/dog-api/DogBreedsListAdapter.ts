import { IHttpClient } from '../../interfaces/IHttpClient';
import { IApiAdapterConfig } from '../BaseApiAdapter';
import { IDogBreedsListResponse } from './responses/IDogBreedsListResponse';
import { BaseApiAdapter } from '../BaseApiAdapter';

export class DogBreedsListAdapter extends BaseApiAdapter {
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

  public processResponse(response: IDogBreedsListResponse): string[] {
    // Extract keys from message object (breed names)
    return Object.keys(response.message);
  }

  public getAdapterInfo(): string {
    return 'Dog Breeds List API';
  }

  protected buildEndpointUrl(_params?: any): string {
    return `${this.baseUrl}${this.getEndpointPath()}`;
  }

  protected getEndpointPath(): string {
    return '/breeds/list/all';
  }
}
