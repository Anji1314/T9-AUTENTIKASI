import { Router } from 'express';
import {
    getWisata,
    postWisata,
    putWisata,
    deleteWisata,
    getWisataById,
    getUlasanWisata,
    postUlasan,
} from '../controllers/wisata.controller.js';

import {
    validasiWisata,
    validasiUpdateWisata,
    validasiUlasan,
} from '../validators/wisata.validator.js';

import { butuhLogin } from '../middleware/auth.js';

const router = Router();

router.get('/', getWisata);
router.get('/:id', getWisataById);
router.get('/:id/ulasan', getUlasanWisata);
router.post('/', butuhLogin, validasiWisata, postWisata);
router.post('/:id/ulasan', butuhLogin, validasiUlasan, postUlasan);
router.put('/:id', butuhLogin, validasiUpdateWisata, putWisata);
router.delete('/:id', butuhLogin, deleteWisata);

export default router;