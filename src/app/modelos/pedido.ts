export interface ItemPedido { producto_id: number; cantidad: number; }
export interface LineaPedido { producto_id: number; producto: string; cantidad: number; precio_unitario: string; subtotal: string; }
export interface PedidoApi { id: number; cliente_id?: number; fecha: string; estado: string; total: string; detalle?: LineaPedido[]; }
export interface RespuestaQR { pedido_id: number; estado: string; contenido: string; qr: string; }
export const ESTADOS = ['pendiente', 'pagado', 'enviado', 'entregado', 'cancelado'];
export interface PedidoAdmin { id: number; fecha: string; estado: string; total: string; entregado_en: string | null; cliente: string; }
export interface PedidoVerificado extends PedidoAdmin { detalle: LineaPedido[]; }
export interface RespuestaEntrega { mensaje: string; pedido: { id: number; estado: string; total: string; entregado_en: string }; }
