import { PedidoAdmin, PedidoVerificado, RespuestaEntrega } from '../modelos/pedido';
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APP_URL } from '../config';
import { Categoria, ProductoNuevo, ProductoApi } from '../modelos/producto';

// Lo que solo usa el panel de administración
@Injectable({ providedIn: 'root' })
export class Admin {
  private http = inject(HttpClient);

  // Ruta libre: llena el <select> de categorías
  categorias() {
    return this.http.get<Categoria[]>(`${APP_URL}/categorias`);
  }

  // Protegida (verificarToken + soloAdmin). El token lo pone el interceptor.
  crearProducto(datos: ProductoNuevo) {
    return this.http.post<ProductoApi>(`${APP_URL}/productos`, datos);
  }
  actualizarProducto(id: number, datos: ProductoNuevo) {
    return this.http.put<ProductoApi>(`${APP_URL}/productos/${id}`, datos);
  }
  desactivarProducto(id: number) {
    return this.http.delete(`${APP_URL}/productos/${id}`);
  }

  crearCategoria(nombre: string) {
    return this.http.post<Categoria>(`${APP_URL}/categorias`, { nombre });
  }
  actualizarCategoria(id: number, nombre: string) {
    return this.http.put<Categoria>(`${APP_URL}/categorias/${id}`, { nombre });
  }
  desactivarCategoria(id: number) {
    return this.http.delete(`${APP_URL}/categorias/${id}`);
  }

    reporte(clave: string, params: Record<string, string>) {
    return this.http.get<Record<string, unknown>[]>(`${APP_URL}/reportes/${clave}`, { params });
  }
  descargarReporte(clave: string, formato: 'xlsx' | 'pdf', params: Record<string, string>) {
    return this.http.get(`${APP_URL}/reportes/${clave}`, {
      params: { ...params, formato },
      responseType: 'blob',
    });
  }



  todosLosPedidos() { return this.http.get<PedidoAdmin[]>(`${APP_URL}/pedidos/admin/todos`); }
    cambiarEstado(id: number, estado: string, fecha_estimada?: string) {
    return this.http.patch<PedidoAdmin>(`${APP_URL}/pedidos/${id}/estado`, { estado, fecha_estimada });
  }
  verificar(codigo: string) { return this.http.get<PedidoVerificado>(`${APP_URL}/pedidos/verificar/${codigo}`); }
  entregar(codigo: string) { return this.http.patch<RespuestaEntrega>(`${APP_URL}/pedidos/verificar/${codigo}/entregar`, {}); }
}
