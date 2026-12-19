export interface ItemPedido { producto_id: number; cantidad: number; }
export interface LineaPedido {
  producto_id: number; producto: string; cantidad: number;
  precio_unitario: string; iva_porcentaje?: string; subtotal: string;
}
export interface Banco { id: number; nombre: string; }
export interface DatosPago { banco_id: number; cedula_ruc: string; }
export interface Pago {
  numero_comprobante: string; metodo: string; referencia: string | null;
  cedula_ruc: string; monto: string; base_imponible: string; iva: string;
  fecha_pago: string; banco: string;
}
export interface Seguimiento { estado: string; fecha: string; fecha_estimada: string | null; }
export interface EstadoPedido { nombre: string; orden: number; }

export interface PedidoApi {
  id: number; cliente_id?: number; fecha: string; estado: string; total: string;
  codigo?: string; fecha_estimada?: string | null; entregado_en?: string | null;
  cliente?: string; email?: string; numero_comprobante?: string;
  detalle?: LineaPedido[]; pago?: Pago; seguimiento?: Seguimiento[];
}
export interface RespuestaQR { pedido_id: number; estado: string; contenido: string; qr: string; }

// Los 4 estados de MUYU (la fuente real es la tabla estados_pedido de la base)
export const ESTADOS = ['Pedido recibido', 'Entregado al transportista', 'En reparto', 'Entregado'];

export interface PedidoAdmin {
  id: number; fecha: string; estado: string; total: string; entregado_en: string | null;
  cliente: string; fecha_estimada?: string | null; numero_comprobante?: string | null; banco?: string | null;
}
export interface PedidoVerificado extends PedidoAdmin { detalle: LineaPedido[]; }
export interface RespuestaEntrega { mensaje: string; pedido: { id: number; estado: string; total: string; entregado_en: string }; }

