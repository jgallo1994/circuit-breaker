import { Response } from 'express';

export class ResponseHandler {
  public static success<T>(
    res: Response,
    data: T,
    message?: string,
    statusCode: number = 200
  ): void {
    const response: any = {
      success: true,
      data,
      timestamp: new Date().toISOString()
    };

    if (message) {
      response.message = message;
    }

    res.status(statusCode).json(response);
  }

  public static created<T>(
    res: Response,
    data: T,
    message?: string
  ): void {
    this.success(res, data, message, 201);
  }

  public static noContent(res: Response): void {
    res.status(204).send();
  }

  public static paginated<T>(
    res: Response,
    data: T[],
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    }
  ): void {
    const response = {
      success: true,
      data,
      pagination: {
        page: pagination.page,
        limit: pagination.limit,
        total: pagination.total,
        totalPages: pagination.totalPages,
        hasNext: pagination.page < pagination.totalPages,
        hasPrev: pagination.page > 1
      },
      timestamp: new Date().toISOString()
    };

    res.status(200).json(response);
  }
}
