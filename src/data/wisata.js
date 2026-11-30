import { prisma } from '../config/prisma.js';


export async function findAllWisata({ skip, take, nama, kategori }) {
    const where = {};

    if (nama) {
        where.nama = {
            contains: nama,
        };
    }

    if (kategori) {
        where.kategori = {
            nama_kategori: {
                contains: kategori,
            },
        };
    }

    return prisma.wisata.findMany({
        where,
        skip,
        take,
        orderBy: {
            id: 'asc',
        },
        include: {
            kategori: true,
        },
    });
}

export async function countWisata({ nama, kategori }) {
    const where = {};

    if (nama) {
        where.nama = {
            contains: nama,
        };
    }

    if (kategori) {
        where.kategori = {
            nama_kategori: {
                contains: kategori,
            },
        };
    }

    return prisma.wisata.count({ where });
}

export async function createWisata(data) {
    return prisma.wisata.create({
        data,
        include: {
            kategori: true,
        },
    });
}

export async function findWisataByNama(nama) {
    return prisma.wisata.findFirst({
        where: {
            nama,
        },
    });
}

export async function updateWisataById(id, data) {
    return prisma.wisata.update({
        where: { id },
        data,
        include: {
            kategori: true,
        },
    });
}

export async function findWisataById(id) {
    return prisma.wisata.findUnique({
        where: { id },
    });
}

export async function findWisataDetailById(id) {
    return prisma.wisata.findUnique({
        where: { id },
        include: {
            kategori: true,
        },
    });
}

export async function deleteWisataById(id) {
    return prisma.wisata.delete({
        where: { id },
    });
}

export async function findUlasanByWisataId(id) {
    return prisma.ulasan.findMany({
        where: {
            wisata_id: id,
        },
    });
}

export async function createUlasan(data) {
    return prisma.$transaction(async (tx) => {
        const ulasan = await tx.ulasan.create({
            data,
        });

        await tx.wisata.update({
            where: {
                id: data.wisata_id,
            },
            data: {
                jumlah_ulasan: {
                    increment: 1,
                },
            },
        });

        return ulasan;
    });
}