import Joi from 'joi';

const wisataSchema = Joi.object({
    nama: Joi.string().min(3).max(150).required(),
    lokasi: Joi.string().max(255).required(),
    harga_tiket: Joi.number().min(0).required(),
    rating: Joi.number().min(0).max(5),
    tanggal_dibuka: Joi.date().iso(),
    aktif: Joi.boolean(),
    kategori_id: Joi.number().integer().positive().required(),
});

const ulasanSchema = Joi.object({
    nama_pengulas: Joi.string().min(3).max(100).required(),
    komentar: Joi.string().min(1).required(),
    rating: Joi.number().min(0).max(5).required(),
    wisata_id: Joi.number().integer().positive().required(),
});

function prosesValidasi(error, res) {
    const isRequiredError = error.details.some(
        (detail) => detail.type === 'any.required'
    );

    const statusCode = isRequiredError ? 400 : 422;

    return res.status(statusCode).json({
        success: false,
        error: {
            code: isRequiredError
                ? 'BAD_REQUEST'
                : 'VALIDATION_ERROR',
            message: isRequiredError
                ? 'Field wajib belum diisi'
                : 'Data tidak memenuhi aturan validasi',
            details: error.details.map((detail) => detail.message),
        },
    });
}

export function validasiWisata(req, res, next) {
    const { error, value } = wisataSchema.validate(req.body, {
        abortEarly: false,
        convert: true,
        stripUnknown: false,
    });

    if (error) {
        return prosesValidasi(error, res);
    }

    req.body = value;
    next();
}

export function validasiUpdateWisata(req, res, next) {
    const schema = wisataSchema.fork(
        Object.keys(wisataSchema.describe().keys),
        field => field.optional()
    ).min(1);

    const { error, value } = schema.validate(req.body, {
        abortEarly: false,
        convert: true,
        stripUnknown: false,
    });

    if (error) {
        const statusCode = error.details.some(
            detail => detail.type === 'any.required'
        ) ? 400 : 422;

        return res.status(statusCode).json({
            success: false,
            error: {
                code: 'VALIDATION_ERROR',
                message: 'Validasi data wisata gagal',
                details: error.details.map(detail => detail.message),
            },
        });
    }

    req.body = value;
    next();
}

export function validasiUlasan(req, res, next) {
    const wisataId = Number(req.params.id);

    if (!Number.isInteger(wisataId) || wisataId <= 0) {
        const err = new Error('ID wisata tidak valid');
        err.statusCode = 400;
        err.code = 'INVALID_ID';
        return next(err);
    }

    const { error, value } = ulasanSchema.validate(
        {
            ...req.body,
            wisata_id: wisataId,
        },
        {
            abortEarly: false,
            convert: true,
            stripUnknown: true,
        }
    );

    if (error) {
        return prosesValidasi(error, res);
    }

    req.body = value;
    next();
}