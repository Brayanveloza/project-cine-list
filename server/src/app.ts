import cors from 'cors';
import express from 'express';
import mongoose from 'mongoose';
import { JSON_BODY_LIMIT } from './config/constants';
import { CLIENT_ORIGIN, MONGODB_URI, PORT } from './config/env';
import { errorHandler } from './middlewares/error-handler';
import { notFound } from './middlewares/not-found';
import routes from './routes';

const app = express();

app.set('trust proxy', 1);
app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json({ limit: JSON_BODY_LIMIT }));
app.use(routes);
app.use(notFound);
app.use(errorHandler);

mongoose
  .connect(MONGODB_URI, { maxPoolSize: 10 })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor escuchando en el puerto ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('No se pudo conectar a la base de datos', error);
    process.exit(1);
  });