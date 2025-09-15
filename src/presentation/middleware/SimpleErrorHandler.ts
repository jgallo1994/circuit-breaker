import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { DomainError } from '../../domain/errors/DomainError';
import { ValidationError } from '../../shared/validation/ValidationError';

export class SimpleErrorHandler {
  public static handle(
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
  ): void {
    console.error('Error occurred:', error.message, {
      method: req.method,
      url: req.url,
      userAgent: req.get('User-Agent'),
      ip: req.ip
    });

    // Error de validación Zod
    if (error instanceof ZodError) {
      const validationError = ValidationError.fromZodError(error);
      SimpleErrorHandler.sendErrorResponse(res, 400, 'VALIDATION_ERROR', validationError.message, validationError.context);
      return;
    }

    // Error de dominio personalizado
    if (error instanceof DomainError) {
      const httpStatus = SimpleErrorHandler.mapDomainErrorToHttpStatus(error);
      SimpleErrorHandler.sendErrorResponse(res, httpStatus, error.code, error.message, error.context);
      return;
    }

    // Error de validación personalizado
    if (error instanceof ValidationError) {
      SimpleErrorHandler.sendErrorResponse(res, 400, error.code, error.message, error.context);
      return;
    }

    // Error de sintaxis JSON
    if (error instanceof SyntaxError && 'body' in error) {
      SimpleErrorHandler.sendErrorResponse(res, 400, 'INVALID_JSON', 'Invalid JSON format in request body');
      return;
    }

    // Error de timeout
    if (error.name === 'AbortError' || error.message.includes('timeout')) {
      SimpleErrorHandler.sendErrorResponse(res, 408, 'REQUEST_TIMEOUT', 'Request timeout');
      return;
    }

    // Error de conexión
    if (error.message.includes('ECONNREFUSED') || error.message.includes('ENOTFOUND')) {
      SimpleErrorHandler.sendErrorResponse(res, 503, 'SERVICE_UNAVAILABLE', 'External service unavailable');
      return;
    }

    // Error genérico del servidor
    SimpleErrorHandler.sendErrorResponse(res, 500, 'INTERNAL_SERVER_ERROR', 'Internal server error');
  }

  public static notFound(req: Request, res: Response, next: NextFunction): void {
    SimpleErrorHandler.sendErrorResponse(res, 404, 'NOT_FOUND', `Endpoint not found: ${req.method} ${req.url}`);
  }

  private static mapDomainErrorToHttpStatus(error: DomainError): number {
    switch (error.code) {
      case 'IMAGE_NOT_FOUND':
        return 404;
      case 'INVALID_URL':
        return 400;
      case 'CIRCUIT_BREAKER_OPEN':
        return 503;
      case 'EXTERNAL_SERVICE_ERROR':
        return 502;
      case 'VALIDATION_ERROR':
        return 400;
      default:
        return 500;
    }
  }

  private static sendErrorResponse(
    res: Response,
    statusCode: number,
    errorCode: string,
    message: string,
    context?: any
  ): void {
    const error: any = {
      code: errorCode,
      message,
      timestamp: new Date().toISOString()
    };

    // Solo incluir contexto en desarrollo
    if (process.env.NODE_ENV === 'development' && context) {
      error.context = context;
    }

    const response = {
      success: false,
      error
    };

    res.status(statusCode).json(response);
  }
}
