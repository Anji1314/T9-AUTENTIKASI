import jwt from 'jsonwebtoken';
import { AppError } from '../utils/AppError.js';

export function butuhLogin(req, res, next) {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith('Bearer ')) {
        return next(
            new AppError(
                401,
                'TOKEN_DIPERLUKAN',
                'Token autentikasi diperlukan'
            )
        );
    }

    const token = authorization.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;
        next();
    } catch (error) {
        return next(
            new AppError(
                401,
                'TOKEN_TIDAK_VALID',
                'Token tidak valid atau telah kedaluwarsa'
            )
        );
    }
}