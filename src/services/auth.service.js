import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import {
    cariUserByEmail,
    buatUser,
} from '../models/user.model.js';
import { AppError } from '../utils/AppError.js';

export async function registerUser(email, password) {
    const userLama = await cariUserByEmail(email);

    if (userLama) {
        throw new AppError(
            409,
            'EMAIL_DUPLIKAT',
            'Email sudah terdaftar'
        );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await buatUser(email, passwordHash);

    return user;
}

export async function loginUser(email, password) {
    const user = await cariUserByEmail(email);

    if (!user) {
        throw new AppError(
            401,
            'LOGIN_GAGAL',
            'Email atau password salah'
        );
    }

    const passwordCocok = await bcrypt.compare(
        password,
        user.passwordHash
    );

    if (!passwordCocok) {
        throw new AppError(
            401,
            'LOGIN_GAGAL',
            'Email atau password salah'
        );
    }

    const token = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET,
        { expiresIn: '5s' }
    );

    return token;
}