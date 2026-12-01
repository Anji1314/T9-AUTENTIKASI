import express from 'express';
import { logger } from './middleware/logger.js';
import wisataRouter from './routes/wisata.routes.js';
import authRoutes from './routes/auth.routes.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';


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
app.use('/auth', authRoutes);

// 404
app.use(notFound);

// Error handler
app.use(errorHandler);

export default app;