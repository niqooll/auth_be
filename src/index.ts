import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.send('API Server with TypeScript is running!');
});

app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});