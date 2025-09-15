import { DomainError } from './DomainError';

export class UrlError extends DomainError {
  constructor(message: string, details?: any) {
    super(message, 'URL_ERROR', details);
    this.name = 'UrlError';
  }

  public static emptyUrl(): UrlError {
    return new UrlError('URL cannot be empty or null');
  }

  public static invalidFormat(url: string): UrlError {
    return new UrlError(
      `Invalid URL format: ${url}. Must be a valid URL`,
      { url }
    );
  }

  public static invalidProtocol(url: string): UrlError {
    return new UrlError(
      `Invalid protocol in URL: ${url}. Only HTTP and HTTPS protocols are allowed`,
      { url, allowedProtocols: ['http', 'https'] }
    );
  }

  public static apiUrlEmpty(): UrlError {
    return new UrlError('API URL cannot be empty or null');
  }

  public static apiUrlInvalidFormat(url: string): UrlError {
    return new UrlError(
      `Invalid API URL format: ${url}. Must be a valid URL`,
      { url }
    );
  }

  public static apiUrlInvalidProtocol(url: string): UrlError {
    return new UrlError(
      `Invalid protocol in API URL: ${url}. Only HTTP and HTTPS protocols are allowed`,
      { url, allowedProtocols: ['http', 'https'] }
    );
  }
}
