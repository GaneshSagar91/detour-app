import express from 'express';
import morgan from 'morgan';
import { config } from 'dotenv';
import mongoose from 'mongoose';

config({ path: `.env.${process.env.NODE_ENV || 'development'}` });

import tourRouter from './routes/tour.routes.js';

const app = express();

// MIDDLEWARES
app.use(express.json());
app.use(morgan('dev'));

// ROUTES
app.use('/api/v1/tours', tourRouter);

// SERVER
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Detours API running on http://localhost:${port}`);
  mongoose
    .connect(process.env.MONGO_URI)
    .then((con) => console.log('Connected to mongodb'));
});
