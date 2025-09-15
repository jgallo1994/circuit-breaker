import { UrlError } from '../errors/UrlError';

export class ApiUrl {
  private constructor(private readonly _value: string) {
    this.validateUrl(_value);
  }

  public static create(url: string): ApiUrl {
    return new ApiUrl(url);
  }

  public get value(): string {
    return this._value;
  }

  public buildEndpoint(endpoint: string): string {
    const baseUrl = this._value.endsWith('/') ? this._value.slice(0, -1) : this._value;
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    return `${baseUrl}${cleanEndpoint}`;
  }

  public isHttps(): boolean {
    return this._value.startsWith('https://');
  }

  public getDomain(): string {
    try {
      return new URL(this._value).hostname;
    } catch {
      throw UrlError.invalidFormat(this._value);
    }
  }

  public equals(other: ApiUrl): boolean {
    return this._value === other._value;
  }

  private validateUrl(url: string): void {
    if (!url || url.trim() === '') {
      throw UrlError.apiUrlEmpty();
    }

    try {
      new URL(url);
    } catch {
      throw UrlError.apiUrlInvalidFormat(url);
    }

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      throw UrlError.apiUrlInvalidProtocol(url);
    }
  }
}
