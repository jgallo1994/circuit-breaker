import { DomainError } from './DomainError';

export class ImageNotFoundError extends DomainError {
  constructor(source: string, breed?: string) {
    super(
      `Image not found from ${source}${breed ? ` for breed: ${breed}` : ''}`,
      'IMAGE_NOT_FOUND',
      { source, breed }
    );
  }
}
