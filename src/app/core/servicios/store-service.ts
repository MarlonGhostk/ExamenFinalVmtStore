import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { SUPABASE_URL } from '../interceptores/auth-interceptor';

export interface Categoria {
  id: number;
  name: string;
  active: boolean;
}

export interface Producto {
  id: number;
  category_id: number;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  image_path: string | null;
  active: boolean;
  exam_categories?: Pick<Categoria, 'id' | 'name'> | null;
}

export interface Persona {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  active: boolean;
}

@Injectable({ providedIn: 'root' })
export class StoreService {
  private http = inject(HttpClient);
  private rest = `${SUPABASE_URL}/rest/v1`;

  getProductos() {
    return this.http.get<Producto[]>(
      `${this.rest}/exam_products?select=*,exam_categories(id,name)&order=id.asc`
    );
  }

  getProductosActivos() {
    return this.http.get<Producto[]>(
      `${this.rest}/exam_products?select=*&active=eq.true`
    );
  }

  getProductoPorId(id: string | number) {
    const params = new HttpParams()
      .set('select', '*,exam_categories(id,name)')
      .set('id', `eq.${id}`);
    return this.http.get<Producto[]>(`${this.rest}/exam_products`, { params });
  }

  getCategorias() {
    return this.http.get<Categoria[]>(
      `${this.rest}/exam_categories?select=*&order=id.asc`
    );
  }

  getClientes() {
    return this.http.get<Persona[]>(
      `${this.rest}/exam_customers?select=*&order=id.asc`
    );
  }

  getVendedores() {
    return this.http.get<Persona[]>(
      `${this.rest}/exam_sellers?select=*&order=id.asc`
    );
  }
}

export function codigoProducto(producto: Producto, categoria: string): string {
  const prefijo = categoria.normalize('NFD').replace(/[\u0300-\u036f]/g, '').slice(0, 3).toUpperCase();
  return `VMT-${prefijo}-${String(producto.id).padStart(3, '0')}`;
}

export function obtenerImagenProducto(producto: Producto | null | undefined): string | null {
  const path = producto?.image_path?.trim();
  if (!path) return null;

  if (/^(https?:|data:)/i.test(path)) {
    return path;
  }

  const encodedPath = path
    .replace(/^\/+/, '')
    .split('/')
    .map(encodeURIComponent)
    .join('/');
  return `${SUPABASE_URL}/storage/v1/object/public/exam-products/${encodedPath}`;
}