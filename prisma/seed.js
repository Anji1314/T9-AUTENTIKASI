import { prisma } from '../src/config/prisma.js';

async function main() {
    // Membuat kategori
    const pantai = await prisma.kategori.upsert({
        where: { nama_kategori: 'Pantai' },
        update: {},
        create: {
            nama_kategori: 'Pantai',
            deskripsi: 'Destinasi wisata pantai',
        },
    });

    const airTerjun = await prisma.kategori.upsert({
        where: { nama_kategori: 'Air Terjun' },
        update: {},
        create: {
            nama_kategori: 'Air Terjun',
            deskripsi: 'Destinasi wisata air terjun',
        },
    });

    const gunung = await prisma.kategori.upsert({
        where: { nama_kategori: 'Gunung' },
        update: {},
        create: {
            nama_kategori: 'Gunung',
            deskripsi: 'Destinasi wisata pegunungan',
        },
    });

    const pulau = await prisma.kategori.upsert({
        where: { nama_kategori: 'Pulau' },
        update: {},
        create: {
            nama_kategori: 'Pulau',
            deskripsi: 'Destinasi wisata pulau',
        },
    });

    // Membuat data wisata
    const dataWisata = [
        {
            nama: 'Pantai Kuta Mandalika',
            lokasi: 'Kuta, Lombok Tengah',
            harga_tiket: 10000,
            rating: 4.8,
            tanggal_dibuka: new Date('2020-01-01'),
            aktif: true,
            jumlah_ulasan: 0,
            kategori_id: pantai.id,
        },
        {
            nama: 'Pantai Senggigi',
            lokasi: 'Senggigi, Lombok Barat',
            harga_tiket: 15000,
            rating: 4.7,
            tanggal_dibuka: new Date('2020-01-01'),
            aktif: true,
            jumlah_ulasan: 0,
            kategori_id: pantai.id,
        },
        {
            nama: 'Pantai Tanjung Aan',
            lokasi: 'Tanjung Aan, Lombok Tengah',
            harga_tiket: 10000,
            rating: 4.9,
            tanggal_dibuka: new Date('2020-01-01'),
            aktif: true,
            jumlah_ulasan: 0,
            kategori_id: pantai.id,
        },
        {
            nama: 'Air Terjun Sendang Gile',
            lokasi: 'Senaru, Lombok Utara',
            harga_tiket: 10000,
            rating: 4.6,
            tanggal_dibuka: new Date('2020-01-01'),
            aktif: true,
            jumlah_ulasan: 0,
            kategori_id: airTerjun.id,
        },
        {
            nama: 'Air Terjun Tiu Kelep',
            lokasi: 'Senaru, Lombok Utara',
            harga_tiket: 15000,
            rating: 4.8,
            tanggal_dibuka: new Date('2020-01-01'),
            aktif: true,
            jumlah_ulasan: 0,
            kategori_id: airTerjun.id,
        },
        {
            nama: 'Gunung Rinjani',
            lokasi: 'Sembalun, Lombok Timur',
            harga_tiket: 50000,
            rating: 4.9,
            tanggal_dibuka: new Date('2020-01-01'),
            aktif: true,
            jumlah_ulasan: 0,
            kategori_id: gunung.id,
        },
        {
            nama: 'Gili Trawangan',
            lokasi: 'Gili Trawangan, Lombok Utara',
            harga_tiket: 25000,
            rating: 4.8,
            tanggal_dibuka: new Date('2020-01-01'),
            aktif: true,
            jumlah_ulasan: 0,
            kategori_id: pulau.id,
        },
        {
            nama: 'Gili Meno',
            lokasi: 'Gili Meno, Lombok Utara',
            harga_tiket: 20000,
            rating: 4.7,
            tanggal_dibuka: new Date('2020-01-01'),
            aktif: true,
            jumlah_ulasan: 0,
            kategori_id: pulau.id,
        },
    ];

    for (const wisata of dataWisata) {
        await prisma.wisata.upsert({
            where: { nama: wisata.nama },
            update: {},
            create: wisata,
        });
    }

    console.log('Seed data berhasil dimasukkan!');
}

main()
    .catch((error) => {
        console.error('Seed gagal:', error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });