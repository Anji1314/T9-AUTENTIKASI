import {
    findAllWisata,
    countWisata,
    createWisata,
    findWisataByNama,
    updateWisataById,
    findWisataById,
    deleteWisataById,
    findWisataDetailById,
    findUlasanByWisataId,
    createUlasan,
} from '../data/wisata.js';

import { AppError } from '../utils/AppError.js';

export async function getAllWisata(query) {
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 5;
    const nama = query.nama || '';
    const kategori = query.kategori || '';

    if (page < 1 || limit < 1) {
        const error = new Error('Page dan limit harus lebih besar dari 0');
        error.status = 400;
        throw error;
    }

    const skip = (page - 1) * limit;

    const filter = { nama, kategori };

    const [data, total] = await Promise.all([
        findAllWisata({ skip, take: limit, nama, kategori }),
        countWisata(filter),
    ]);

    return {
        data,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        },
    };
}

export async function addWisata(data) {
    const wisata = await findWisataByNama(data.nama);

    if (wisata) {
        throw new AppError(
            409,
            'WISATA_DUPLICATE',
            'Nama wisata sudah terdaftar'
        );
    }

    return createWisata(data);
}

export async function editWisata(id, data) {
    const wisataId = parseInt(id);

    if (!Number.isInteger(wisataId) || wisataId <= 0) {
        throw new AppError(400, 'INVALID_ID', 'ID wisata tidak valid');
    }

    const wisata = await findWisataById(wisataId);

    if (!wisata) {
        throw new AppError(404, 'WISATA_NOT_FOUND', 'Data wisata tidak ditemukan');
    }

    return updateWisataById(wisataId, data);
}

export async function removeWisata(id) {
    const wisataId = parseInt(id);

    if (!Number.isInteger(wisataId) || wisataId <= 0) {
        throw new AppError(400, 'INVALID_ID', 'ID wisata tidak valid');
    }

    const wisata = await findWisataById(wisataId);

    if (!wisata) {
        throw new AppError(404, 'WISATA_NOT_FOUND', 'Data wisata tidak ditemukan');
    }

    return deleteWisataById(wisataId);
}

export async function getWisataDetail(id) {
    const wisataId = parseInt(id);

    if (!Number.isInteger(wisataId) || wisataId <= 0) {
        throw new AppError(400, 'INVALID_ID', 'ID wisata tidak valid');
    }

    const wisata = await findWisataDetailById(wisataId);

    if (!wisata) {
        throw new AppError(404, 'WISATA_NOT_FOUND', 'Data wisata tidak ditemukan');
    }

    return wisata;
}

export async function getUlasanByWisataId(id) {
    const wisataId = parseInt(id);

    if (!Number.isInteger(wisataId) || wisataId <= 0) {
        throw new AppError(400, 'INVALID_ID', 'ID wisata tidak valid');
    }

    const wisata = await findWisataById(wisataId);

    if (!wisata) {
        throw new AppError(404, 'WISATA_NOT_FOUND', 'Data wisata tidak ditemukan');
    }

    const ulasan = await findUlasanByWisataId(wisataId);

    return ulasan;
}

export async function addUlasan(data) {
    const wisataId = parseInt(data.wisata_id);

    if (!Number.isInteger(wisataId) || wisataId <= 0) {
        throw new AppError(400, 'INVALID_ID', 'ID wisata tidak valid');
    }

    const wisata = await findWisataById(wisataId);

    if (!wisata) {
        throw new AppError(404, 'WISATA_NOT_FOUND', 'Data wisata tidak ditemukan');
    }

    if (!data.nama_pengulas || !data.komentar || data.rating === undefined) {
        throw new AppError(400, 'REQUIRED_FIELDS', 'Nama pengulas, komentar, dan rating wajib diisi');
    }

    if (
        typeof data.nama_pengulas !== 'string' ||
        data.nama_pengulas.trim().length < 3 ||
        data.nama_pengulas.trim().length > 100
    ) {
        throw new AppError(422, 'INVALID_NAMA_PENGULAS', 'Nama pengulas harus 3-100 karakter');
    }

    if (
        typeof data.komentar !== 'string' ||
        data.komentar.trim().length < 1
    ) {
        throw new AppError(422, 'INVALID_KOMENTAR', 'Komentar tidak boleh kosong');
    }

    if (
        typeof data.rating !== 'number' ||
        data.rating < 0 ||
        data.rating > 5
    ) {
        throw new AppError(422, 'INVALID_RATING', 'Rating harus berupa angka 0-5');
    }

    return await createUlasan({
        nama_pengulas: data.nama_pengulas.trim(),
        komentar: data.komentar.trim(),
        rating: data.rating,
        wisata_id: wisataId,
    });
}