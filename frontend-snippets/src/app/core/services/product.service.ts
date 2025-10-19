import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../../core/models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private baseUrl = 'http://localhost:3000/api/products';
  constructor(private http: HttpClient) {}
  list(): Observable<Product[]> { return this.http.get<Product[]>(this.baseUrl); }
  get(id: string): Observable<Product> { return this.http.get<Product>(`${this.baseUrl}/${id}`); }
  create(payload: Product): Observable<Product> { return this.http.post<Product>(this.baseUrl, payload); }
  update(id: string, payload: Partial<Product>): Observable<Product> { return this.http.put<Product>(`${this.baseUrl}/${id}`, payload); }
  remove(id: string): Observable<void> { return this.http.delete<void>(`${this.baseUrl}/${id}`); }
}
