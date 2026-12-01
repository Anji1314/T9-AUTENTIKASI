import { prisma } from '../config/prisma.js';

export async function cariUserByEmail(email) {
    return prisma.user.findUnique({
        where: { email },
    });
}

export async function buatUser(email, passwordHash) {
    return prisma.user.create({
        data: {
            email,
            passwordHash,
        },
        select: {
            id: true,
            email: true,
        },
    });
}

export async function cariUserById(id) {
    return prisma.user.findUnique({
        where: { id },
        select: {
            id: true,
            email: true,
        },
    });
}