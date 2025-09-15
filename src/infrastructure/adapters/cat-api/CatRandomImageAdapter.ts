import { IHttpClient } from '../../interfaces/IHttpClient';
import { IApiAdapterConfig } from '../BaseApiAdapter';
import { ICatRandomImageResponse } from './responses/ICatRandomImageResponse';
import { BaseApiAdapter } from '../BaseApiAdapter';

export class CatRandomImageAdapter extends BaseApiAdapter {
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

  public processResponse(response: ICatRandomImageResponse): string {
    return response.file;
  }

  public getAdapterInfo(): string {
    return 'Cat Random Image API';
  }

  protected buildEndpointUrl(_params?: any): string {
    return `${this.baseUrl}${this.getEndpointPath()}`;
  }

  protected getEndpointPath(): string {
    return '/cat/random';
  }
}
