import { supabase } from '../config/supabase';
import { Product } from '../models/Product';

const TABLE = 'products';

export async function repoList(): Promise<Product[]> {
  const { data, error } = await supabase.from(TABLE).select('*').order('created_at', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function repoGet(id: string): Promise<Product | null> {
  const { data, error } = await supabase.from(TABLE).select('*').eq('id', id).single();
  if (error && error.code !== 'PGRST116') throw error;
  return data ?? null;
}

export async function repoCreate(p: Product): Promise<Product> {
  const { data, error } = await supabase.from(TABLE).insert(p).select('*').single();
  if (error) throw error;
  return data!;
}

export async function repoUpdate(id: string, p: Partial<Product>): Promise<Product | null> {
  const { data, error } = await supabase.from(TABLE).update(p).eq('id', id).select('*').single();
  if (error && error.code !== 'PGRST116') throw error;
  return data ?? null;
}

export async function repoRemove(id: string): Promise<boolean> {
  const { error } = await supabase.from(TABLE).delete().eq('id', id);
  if (error) throw error;
  return true;
}
