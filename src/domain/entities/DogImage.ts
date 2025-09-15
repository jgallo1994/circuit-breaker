import { UrlError } from '../errors/UrlError';
import { ExternalServiceError } from '../errors/ExternalServiceError';

export class DogImage {
  private constructor(
    private readonly _url: string,
    private readonly _breed?: string,
    private readonly _timestamp: Date = new Date()
  ) {
    this.validateUrl(_url);
  }

  public static create(url: string, breed?: string): DogImage {
    return new DogImage(url, breed);
  }

  public static fromApiResponse(apiResponse: { message: string; status: string }, breed?: string): DogImage {
    if (apiResponse.status !== 'success') {
      throw new ExternalServiceError('dog.ceo', undefined, 'API response indicates failure');
    }
    return new DogImage(apiResponse.message, breed);
  }

  get url(): string {
    return this._url;
  }

  get breed(): string | undefined {
    return this._breed;
  }

  get timestamp(): Date {
    return this._timestamp;
  }

  get isFromDogCeo(): boolean {
    return this._url.includes('dog.ceo');
  }

  public isValidImageUrl(): boolean {
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
    return imageExtensions.some(ext => this._url.toLowerCase().includes(ext));
  }

  public toPlainObject() {
    return {
      url: this._url,
      breed: this._breed,
      timestamp: this._timestamp.toISOString(),
      isValidImage: this.isValidImageUrl(),
      source: this.isFromDogCeo ? 'dog.ceo' : 'unknown'
    };
  }

  private validateUrl(url: string): void {
    if (!url || url.trim() === '') {
      throw UrlError.emptyUrl();
    }

    try {
      new URL(url);
    } catch {
      throw UrlError.invalidFormat(url);
    }
  }
}
