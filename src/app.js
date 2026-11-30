import express from 'express';
import { logger } from './middleware/logger.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';
import wisataRouter from './routes/wisata.routes.js';

const app = express();

// Middleware utama
app.use(express.json());
app.use(logger);

// Endpoint utama
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'REST API Destinasi Wisata Lombok',
    });
});

// Router
app.use('/wisata', wisataRouter);

// 404
app.use(notFound);

// Error handler
app.use(errorHandler);

export default app;