import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import productRoutes from './routes/product.routes';

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

app.get('/health', (_req, res) => res.status(200).json({ ok: true }));

app.use('/api/products', productRoutes);

app.use((_req, res) => res.status(404).json({ message: 'Route not found' }));

app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('[Unhandled]', err);
  res.status(500).json({ message: 'Internal server error' });
});

const PORT = Number(process.env.PORT || 3000);
app.listen(PORT, () => console.log(`API listening on port ${PORT}`));
