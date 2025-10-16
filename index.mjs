import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { generateProfile } from './controllers/profileController.mjs';

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connecté'))
  .catch(err => console.error('Erreur MongoDB:', err));

app.get('/generate-profile', generateProfile);


app.listen(port, () => {
  console.log(`Serveur lancé sur http://localhost:${port}`);
});
