-- CreateTable
CREATE TABLE `kategori` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nama_kategori` VARCHAR(100) NOT NULL,
    `deskripsi` TEXT NULL,

    UNIQUE INDEX `kategori_nama_kategori_key`(`nama_kategori`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `wisata` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nama` VARCHAR(150) NOT NULL,
    `lokasi` VARCHAR(255) NOT NULL,
    `harga_tiket` DOUBLE NOT NULL,
    `rating` DOUBLE NOT NULL DEFAULT 0,
    `tanggal_dibuka` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `aktif` BOOLEAN NOT NULL DEFAULT true,
    `jumlah_ulasan` INTEGER NOT NULL DEFAULT 0,
    `kategori_id` INTEGER NOT NULL,

    UNIQUE INDEX `wisata_nama_key`(`nama`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ulasan` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nama_pengulas` VARCHAR(100) NOT NULL,
    `komentar` TEXT NOT NULL,
    `rating` DOUBLE NOT NULL,
    `tanggal_ulasan` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `wisata_id` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `wisata` ADD CONSTRAINT `wisata_kategori_id_fkey` FOREIGN KEY (`kategori_id`) REFERENCES `kategori`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ulasan` ADD CONSTRAINT `ulasan_wisata_id_fkey` FOREIGN KEY (`wisata_id`) REFERENCES `wisata`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
