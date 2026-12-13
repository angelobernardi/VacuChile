import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import personRoutes from './routes/person.routes';
import vaccineRoutes from './routes/vaccine.routes';
import userRoutes from './routes/user.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/users', userRoutes);
app.use('/api/persons', personRoutes);
app.use('/api/vaccines', vaccineRoutes);

// Ruta de salud
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', message: 'API VacuChile operativa' });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
