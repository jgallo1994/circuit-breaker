import { LogLevel } from './LogLevel';

export interface ILogger {
  debug(message: string, context?: Record<string, any>): void;
  info(message: string, context?: Record<string, any>): void;
  warn(message: string, context?: Record<string, any>): void;
  error(message: string, error?: Error, context?: Record<string, any>): void;
}

export class Logger implements ILogger {
  private static instance: Logger;
  private readonly serviceName: string;
  private readonly environment: string;

  private constructor() {
    this.serviceName = process.env.SERVICE_NAME || 'circuit-breaker-api';
    this.environment = process.env.NODE_ENV || 'development';
  }

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  public debug(message: string, context?: Record<string, any>): void {
    this.log(LogLevel.DEBUG, message, context);
  }

  public info(message: string, context?: Record<string, any>): void {
    this.log(LogLevel.INFO, message, context);
  }

  public warn(message: string, context?: Record<string, any>): void {
    this.log(LogLevel.WARN, message, context);
  }

  public error(message: string, error?: Error, context?: Record<string, any>): void {
    const errorContext = error ? {
      errorName: error.name,
      errorMessage: error.message,
      errorStack: error.stack,
      ...context
    } : context;

    this.log(LogLevel.ERROR, message, errorContext);
  }

  private log(level: LogLevel, message: string, context?: Record<string, any>): void {
    const logEntry = {
      timestamp: new Date().toISOString(),
      level,
      service: this.serviceName,
      environment: this.environment,
      message,
      ...context
    };

    // En desarrollo, usar console.log con colores
    if (this.environment === 'development') {
      const coloredMessage = this.getColoredMessage(level, message);
      console.log(coloredMessage, context || '');
    } else {
      // En producción, usar JSON estructurado
      console.log(JSON.stringify(logEntry));
    }
  }

  private getColoredMessage(level: LogLevel, message: string): string {
    const colors = {
      [LogLevel.DEBUG]: '\x1b[36m', // Cyan
      [LogLevel.INFO]: '\x1b[32m',  // Green
      [LogLevel.WARN]: '\x1b[33m',  // Yellow
      [LogLevel.ERROR]: '\x1b[31m'  // Red
    };
    const reset = '\x1b[0m';
    
    return `${colors[level]}[${level.toUpperCase()}]${reset} ${message}`;
  }
}
