import { InvalidUrlError } from '../errors/InvalidUrlError';
import { ImageNotFoundError } from '../errors/ImageNotFoundError';

export class Image {
  private constructor(
    private readonly _url: string,
    private readonly _source: string,
    private readonly _metadata?: Record<string, any>,
    private readonly _timestamp: Date = new Date()
  ) {
    this.validateUrl(_url);
  }

  public static create(
    url: string, 
    source: string, 
    metadata?: Record<string, any>
  ): Image {
    return new Image(url, source, metadata);
  }

  public static fromApiResponse(
    apiResponse: { message?: string; file?: string; [key: string]: any },
    source: string,
    metadata?: Record<string, any>
  ): Image {
    const url = apiResponse.message || apiResponse.file;
    if (!url) {
      throw new ImageNotFoundError('API response does not contain image URL');
    }
    return new Image(url, source, { ...metadata, apiResponse });
  }

  get url(): string {
    return this._url;
  }

  get source(): string {
    return this._source;
  }

  get metadata(): Record<string, any> | undefined {
    return this._metadata;
  }

  get timestamp(): Date {
    return this._timestamp;
  }

  get isFromSource(): (source: string) => boolean {
    return (source: string) => this._source === source;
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
      throw new InvalidUrlError(this._url);
    }
  }

  public toPlainObject() {
    return {
      url: this._url,
      source: this._source,
      metadata: this._metadata,
      timestamp: this._timestamp.toISOString(),
      isValidImage: this.isValidImageUrl(),
      extension: this.getImageExtension(),
      domain: this.getDomain()
    };
  }

  public equals(other: Image): boolean {
    return this._url === other._url && this._source === other._source;
  }

  private validateUrl(url: string): void {
    if (!url || url.trim() === '') {
      throw new InvalidUrlError('Empty URL');
    }

    try {
      new URL(url);
    } catch {
      throw new InvalidUrlError(url);
    }
  }
}
