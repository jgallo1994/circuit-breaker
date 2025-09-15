import { DomainError } from './DomainError';

export class ExternalServiceError extends DomainError {
  constructor(service: string, statusCode?: number, response?: string) {
    super(
      `External service ${service} failed${statusCode ? ` with status ${statusCode}` : ''}`,
      'EXTERNAL_SERVICE_ERROR',
      { service, statusCode, response }
    );
  }
}
