export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }

  static unauthorizedError(message: string) {
    return new ApiError(401, message);
  }

  static badRequest(message: string) {
    return new ApiError(400, message);
  }
}
