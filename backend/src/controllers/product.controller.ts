import { Request, Response } from 'express';
import * as svc from '../services/product.service';
import { ZodError } from 'zod';

export async function list(req: Request, res: Response) {
  const data = await svc.listProducts();
  res.status(200).json(data);
}

export async function get(req: Request, res: Response) {
  const item = await svc.getProduct(req.params.id);
  if (!item) return res.status(404).json({ message: 'Product not found' });
  res.status(200).json(item);
}

export async function create(req: Request, res: Response) {
  try {
    const created = await svc.createProduct(req.body);
    res.status(201).json(created);
  } catch (err) {
    if (err instanceof ZodError) return res.status(400).json({ message: 'Validation error', issues: err.issues });
    console.error(err);
    res.status(500).json({ message: 'Internal error' });
  }
}

export async function update(req: Request, res: Response) {
  try {
    const updated = await svc.updateProduct(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Product not found' });
    res.status(200).json(updated);
  } catch (err) {
    if (err instanceof ZodError) return res.status(400).json({ message: 'Validation error', issues: err.issues });
    console.error(err);
    res.status(500).json({ message: 'Internal error' });
  }
}

export async function remove(req: Request, res: Response) {
  const ok = await svc.deleteProduct(req.params.id);
  res.status(204).send(); // sem corpo
}
