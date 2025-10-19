import { z } from 'zod';
import { Product } from '../models/Product';
import { repoCreate, repoGet, repoList, repoRemove, repoUpdate } from '../repositories/productRepo';

export const productSchema = z.object({
  name: z.string().min(2),
  price: z.coerce.number().nonnegative(),
  stock: z.coerce.number().int().nonnegative()
});

export async function listProducts() {
  return repoList();
}

export async function getProduct(id: string) {
  return repoGet(id);
}

export async function createProduct(payload: unknown) {
  const parsed = productSchema.parse(payload) as Product;
  return repoCreate(parsed);
}

export async function updateProduct(id: string, payload: unknown) {
  const parsed = productSchema.partial().parse(payload) as Partial<Product>;
  return repoUpdate(id, parsed);
}

export async function deleteProduct(id: string) {
  return repoRemove(id);
}
