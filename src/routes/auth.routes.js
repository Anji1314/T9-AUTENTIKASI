import { Router } from 'express';
import {
    register,
    login,
    saya,
} from '../controllers/auth.controller.js';
import { validasiAuth } from '../validators/auth.validator.js';
import { butuhLogin } from '../middleware/auth.js';

const router = Router();

router.post('/register', validasiAuth, register);
router.post('/login', validasiAuth, login);
router.get('/saya', butuhLogin, saya);

export default router;