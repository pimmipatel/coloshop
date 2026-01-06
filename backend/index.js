import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import catRoutes from './routes/catRoutes.js';
import prRoutes from './routes/prRoutes.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());


const uri = process.env.MONGO_URI;

mongoose
  .connect(uri)
  .then(() => console.log('Mongo connected'))
  .catch((err) => console.error('Mongo error:', err));


app.use('/auth', authRoutes);


app.use('/category', catRoutes);
app.use('/product', prRoutes);


app.use('/uploads', express.static('public/uploads'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
