import { DomainError } from './DomainError';

export class InvalidUrlError extends DomainError {
  constructor(url: string) {
    super(
      `Invalid URL format: ${url}`,
      'INVALID_URL',
      { url }
    );
  }
}
