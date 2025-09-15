import { DomainError } from './DomainError';

export class ValidationError extends DomainError {
  constructor(message: string, details?: any) {
    super(message, 'VALIDATION_ERROR', details);
    this.name = 'ValidationError';
  }

  public static emptyBreedName(): ValidationError {
    return new ValidationError('Breed name cannot be empty or null');
  }

  public static breedNameTooLong(name: string, maxLength: number = 50): ValidationError {
    return new ValidationError(
      `Breed name "${name}" is too long. Maximum allowed length is ${maxLength} characters`,
      { name, length: name.length, maxLength }
    );
  }

  public static invalidBreedNameCharacters(name: string): ValidationError {
    return new ValidationError(
      `Breed name "${name}" contains invalid characters. Only letters, numbers, spaces, and hyphens are allowed`,
      { name, pattern: '^[a-zA-Z0-9\\s\\-]+$' }
    );
  }

  public static invalidImageExtension(url: string): ValidationError {
    return new ValidationError(
      `Invalid image extension in URL: ${url}. Supported formats: jpg, jpeg, png, gif, webp, svg`,
      { url, supportedFormats: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'] }
    );
  }
}
