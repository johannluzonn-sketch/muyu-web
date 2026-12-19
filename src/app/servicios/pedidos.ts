import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APP_URL } from '../config';
import { Banco, DatosPago, EstadoPedido, ItemPedido, PedidoApi, RespuestaQR } from '../modelos/pedido';

@Injectable({ providedIn: 'root' })
export class Pedidos {
  private http = inject(HttpClient);

  // pago es opcional SOLO mientras armamos la pantalla de pagos;
  // sin pago la API responde 400
  crear(items: ItemPedido[], pago?: DatosPago) {
    return this.http.post<PedidoApi>(`${APP_URL}/pedidos`, { items, pago });
  }
  obtener(id: number) { return this.http.get<PedidoApi>(`${APP_URL}/pedidos/${id}`); }
  qr(id: number) { return this.http.get<RespuestaQR>(`${APP_URL}/pedidos/${id}/qr`); }
  misPedidos() { return this.http.get<PedidoApi[]>(`${APP_URL}/pedidos`); }

  bancos() { return this.http.get<Banco[]>(`${APP_URL}/pedidos/bancos`); }
  estados() { return this.http.get<EstadoPedido[]>(`${APP_URL}/pedidos/estados`); }
}

