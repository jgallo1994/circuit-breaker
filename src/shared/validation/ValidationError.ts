import { DomainError } from '../../domain/errors/DomainError';
import { ZodError } from 'zod';

export class ValidationError extends DomainError {
  constructor(message: string, zodError?: ZodError) {
    super(
      message,
      'VALIDATION_ERROR',
      zodError ? {
        issues: zodError.issues,
        formatted: zodError.format()
      } : undefined
    );
  }

  public static fromZodError(zodError: ZodError): ValidationError {
    const message = zodError.issues
      .map(issue => `${issue.path.join('.')}: ${issue.message}`)
      .join(', ');
    
    return new ValidationError(`Validation failed: ${message}`, zodError);
  }
}
