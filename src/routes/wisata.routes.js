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

const router = Router();

router.get('/', getWisata);
router.get('/:id', getWisataById);
router.get('/:id/ulasan', getUlasanWisata);
router.post('/', validasiWisata, postWisata);
router.post('/:id/ulasan', validasiUlasan, postUlasan);
router.put('/:id', validasiUpdateWisata, putWisata);
router.delete('/:id', deleteWisata);

export default router;