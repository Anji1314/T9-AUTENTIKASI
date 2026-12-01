import Joi from 'joi';

const authSchema = Joi.object({
    email: Joi.string()
        .email()
        .max(100)
        .required(),

    password: Joi.string()
        .min(8)
        .max(72)
        .required(),
});

export function validasiAuth(req, res, next) {
    const { error, value } = authSchema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true,
    });

    if (error) {
        const pesan = error.details.map(detail => detail.message);

        return res.status(422).json({
            success: false,
            error: {
                code: 'VALIDATION_ERROR',
                message: pesan,
            },
        });
    }

    req.body = value;
    next();
}