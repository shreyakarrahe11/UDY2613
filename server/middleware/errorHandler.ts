import type {NextFunction, Request, Response} from 'express';

interface HttpError extends Error {
  status?: number;
  statusCode?: number;
  type?: string;
}

export function notFoundApiHandler(req: Request, res: Response): void {
  res.status(404).json({
    success: false,
    error: `API route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(
  err: HttpError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err.type === 'entity.parse.failed') {
    res.status(400).json({
      success: false,
      error: 'Invalid JSON request payload.',
    });
    return;
  }

  if (err.type === 'entity.too.large') {
    res.status(413).json({
      success: false,
      error: 'Request payload is too large.',
    });
    return;
  }

  const status = err.status ?? err.statusCode ?? 500;
  console.error(`[server] Unhandled error (${status}): ${err.message}`);

  res.status(status >= 400 && status < 600 ? status : 500).json({
    success: false,
    error: status < 500 ? err.message : 'An unexpected server error occurred.',
  });
}
