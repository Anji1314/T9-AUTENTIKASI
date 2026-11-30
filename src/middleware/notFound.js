export function notFound(req, res, next) {
    const error = new Error(`Endpoint ${req.originalUrl} tidak ditemukan`);
    error.statusCode = 404;
    error.code = 'NOT_FOUND';

    next(error);
}