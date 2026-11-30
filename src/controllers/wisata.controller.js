import {
    getAllWisata,
    addWisata,
    editWisata,
    removeWisata,
    getWisataDetail,
    getUlasanByWisataId,
    addUlasan,
} from '../services/wisata.service.js';

export async function getWisata(req, res, next) {
    try {
        const result = await getAllWisata(req.query);

        res.status(200).json({
            success: true,
            message: 'Data wisata berhasil diambil',
            ...result,
        });
    } catch (error) {
        next(error);
    }
}

export async function postWisata(req, res, next) {
    try {
        const data = await addWisata(req.body);

        res.status(201).json({
            success: true,
            message: 'Wisata berhasil ditambahkan',
            data,
        });
    } catch (error) {
        next(error);
    }
}

export async function putWisata(req, res, next) {
    try {
        const data = await editWisata(req.params.id, req.body);

        res.status(200).json({
            success: true,
            message: 'Data wisata berhasil diperbarui',
            data,
        });
    } catch (error) {
        next(error);
    }
}

export async function deleteWisata(req, res, next) {
    try {
        await removeWisata(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Data wisata berhasil dihapus',
        });
    } catch (error) {
        next(error);
    }
}

export async function getWisataById(req, res, next) {
    try {
        const data = await getWisataDetail(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Detail wisata berhasil diambil',
            data,
        });
    } catch (error) {
        next(error);
    }
}

export async function getUlasanWisata(req, res, next) {
    try {
        const data = await getUlasanByWisataId(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Ulasan wisata berhasil diambil',
            data,
        });
    } catch (error) {
        next(error);
    }
}

export async function postUlasan(req, res, next) {
    try {
        const data = await addUlasan({
            ...req.body,
            wisata_id: req.params.id,
        });

        res.status(201).json({
            success: true,
            message: 'Ulasan berhasil ditambahkan',
            data,
        });
    } catch (error) {
        next(error);
    }
}