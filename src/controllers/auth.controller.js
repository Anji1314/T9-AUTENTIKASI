import { cariUserById } from '../models/user.model.js';

import {
    registerUser,
    loginUser,
} from '../services/auth.service.js';

export async function register(req, res, next) {
    try {
        const { email, password } = req.body;

        const user = await registerUser(email, password);

        res.status(201).json({
            success: true,
            data: user,
        });
    } catch (error) {
        next(error);
    }
}

export async function login(req, res, next) {
    try {
        const { email, password } = req.body;

        const token = await loginUser(email, password);

        res.status(200).json({
            success: true,
            data: {
                token,
            },
        });
    } catch (error) {
        next(error);
    }
}

export async function saya(req, res, next) {
    try {
        const user = await cariUserById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                error: {
                    code: 'USER_TIDAK_DITEMUKAN',
                        message: 'User tidak ditemukan',
                },
            });
        }

        res.status(200).json({
            success: true,
            data: user,
        });
    } catch (error) {
        next(error);
    }
}