import { IHttpClient } from '../../interfaces/IHttpClient';
import { IApiAdapterConfig } from '../BaseApiAdapter';
import { IDogRandomImageResponse } from './responses/IDogRandomImageResponse';
import { BaseApiAdapter } from '../BaseApiAdapter';

export class DogRandomImageAdapter extends BaseApiAdapter {
  constructor(
    httpClient: IHttpClient,
    config: IApiAdapterConfig
  ) {
    super(httpClient, config);
  }

  public async execute(_params?: any): Promise<string> {
    const response = await this.executeWithFallback();
    return this.processResponse(response);
  }

  public processResponse(response: IDogRandomImageResponse): string {
    return response.message;
  }

  public getAdapterInfo(): string {
    return 'Dog Random Image API';
  }

  protected buildEndpointUrl(_params?: any): string {
    return `${this.baseUrl}${this.getEndpointPath()}`;
  }

  protected getEndpointPath(): string {
    return '/breeds/image/random';
  }
}
