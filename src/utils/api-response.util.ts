export class ApiResponse {
  static success<T>(data: T, message = 'Success', meta?: any) {
    return {
      success: true,
      message,
      data,
      meta,
      timestamp: new Date().toISOString(),
    };
  }

  static error(message: string, statusCode = 500, details?: any) {
    return {
      success: false,
      message,
      statusCode,
      details,
      timestamp: new Date().toISOString(),
    };
  }
}
