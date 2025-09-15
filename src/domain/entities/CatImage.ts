import { InvalidUrlError } from '../errors/InvalidUrlError';

export class CatImage {
  private constructor(
    private readonly _url: string,
    private readonly _breed: string | null = null,
    private readonly _timestamp: Date = new Date()
  ) {
    this.validateUrl(_url);
  }

  public static create(url: string, breed?: string): CatImage {
    return new CatImage(url, breed || null);
  }

  get url(): string {
    return this._url;
  }

  get breed(): string | null {
    return this._breed;
  }

  get timestamp(): Date {
    return this._timestamp;
  }

  public isFromCatService(): boolean {
    return this._url.includes('cat') || this._url.includes('feline');
  }

  public isValidImageUrl(): boolean {
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];
    return imageExtensions.some(ext => this._url.toLowerCase().includes(ext));
  }

  public getImageExtension(): string | null {
    const match = this._url.match(/\.([a-zA-Z0-9]+)(?:\?|$)/);
    return match ? match[1]!.toLowerCase() : null;
  }

  public getDomain(): string {
    try {
      return new URL(this._url).hostname;
    } catch {
      return 'unknown';
    }
  }

  public toPlainObject() {
    return {
      url: this._url,
      breed: this._breed,
      timestamp: this._timestamp.toISOString(),
      isValidImage: this.isValidImageUrl(),
      extension: this.getImageExtension(),
      domain: this.getDomain(),
      source: this.isFromCatService() ? 'cat-service' : 'unknown'
    };
  }

  private validateUrl(url: string): void {
    if (!url || url.trim() === '') {
      throw new InvalidUrlError('Cat image URL cannot be empty');
    }

    try {
      new URL(url);
    } catch {
      throw new InvalidUrlError('Invalid cat image URL format');
    }
  }
}
