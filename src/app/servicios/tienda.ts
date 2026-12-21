import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Producto, ProductoApi } from '../modelos/producto';
import { APP_URL } from '../config';

export interface ItemCarrito {
  producto: Producto;
  cantidad: number;
}

// Traductor: convierte lo que manda la API en lo que usa la app
export function aProducto(p: ProductoApi): Producto {
  return {
    imagen: p.imagen_url,
    id: p.id,
    nombre: p.nombre,
    precio: Number(p.precio),                  // "19.99" -> 19.99
    stock: p.stock,
    categoria: p.categoria,
    descripcion: `Categoría: ${p.categoria}`  // la API todavía no tiene descripción
  };
}

// Traduce el error HTTP a un mensaje que el usuario entienda
export function mensajeError(e: HttpErrorResponse): string {
  if (e.status === 0) return 'Revisar la conexion';
  if (e.status === 404) return 'La ruta no existe en la API (404). Revisa la URL.';
  return `La API respondió con un error (${e.status}).`;
}

function leerCarrito(): ItemCarrito[] {
  try { return JSON.parse(localStorage.getItem('carrito') ?? '[]'); } catch { return []; }
}

@Injectable({ providedIn: 'root' })
export class Tienda {
  private http = inject(HttpClient);

  readonly productos = signal<Producto[]>([]);
  readonly cargando = signal(false);
  readonly error = signal('');

  readonly items = signal<ItemCarrito[]>(leerCarrito());

  // Mensaje breve que se muestra al agregar al carrito
  readonly aviso = signal('');
  private temporizador?: ReturnType<typeof setTimeout>;

  readonly cantidad = computed(() => this.items().reduce((suma, i) => suma + i.cantidad, 0));
  readonly total = computed(() =>
    this.items().reduce((suma, i) => suma + i.cantidad * i.producto.precio, 0));

  constructor() {
    effect(() => localStorage.setItem('carrito', JSON.stringify(this.items())));
    this.cargarProductos();   // apenas se crea la Tienda, pide los productos
  }

  cargarProductos() {
    this.cargando.set(true);
    this.error.set('');
    this.http.get<ProductoApi[]>(`${APP_URL}/productos`).subscribe({
      next: lista => {
        this.productos.set(lista.map(aProducto));
        this.cargando.set(false);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(mensajeError(e));
        this.cargando.set(false);
      },
    });
  }

  buscar(id: number) {
    return this.productos().find(p => p.id === id);
  }

  // Muestra el aviso un par de segundos y lo oculta solo
  private avisar(mensaje: string) {
    clearTimeout(this.temporizador);
    this.aviso.set('');
    setTimeout(() => {
      this.aviso.set(mensaje);
      this.temporizador = setTimeout(() => this.aviso.set(''), 2200);
    }, 30);
  }

  agregar(p: Producto) {
    const item = this.items().find(i => i.producto.id === p.id);
    if (item && item.cantidad >= p.stock) {          // no más que el stock
      this.avisar(`No hay más unidades de ${p.nombre}`);
      return;
    }
    this.items.update(lista => {
      if (!item) return [...lista, { producto: p, cantidad: 1 }];
      return lista.map(i => (i === item ? { ...i, cantidad: i.cantidad + 1 } : i));
    });
    this.avisar(`${p.nombre} agregado al carrito`);
  }

  cambiar(id: number, delta: number) {
    this.items.update(lista => lista.map(i => i.producto.id !== id ? i : { ...i, cantidad: Math.min(i.cantidad + delta, i.producto.stock) }).filter(i => i.cantidad > 0));
  }
  vaciar() { this.items.set([]); }
  quitar(id: number) {
    this.items.update(lista => lista.filter(i => i.producto.id !== id));
  }
}

