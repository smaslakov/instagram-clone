import express, { Response, Request, NextFunction } from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import 'dotenv/config';
import mongoose from 'mongoose';
import { errorMiddleware } from './middlewares/errorMiddleware';
import { router } from './router';

export const PORT = process.env.PORT || 8000;
export const MONGO_URI = process.env.MONGO_URI || '';
const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(cors());
app.use('/api', router);
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  errorMiddleware(err, req, res, next);
});

const start = async () => {
  try {
    await mongoose.connect(MONGO_URI);

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (e) {
    console.error(e);
  }
};

start();
