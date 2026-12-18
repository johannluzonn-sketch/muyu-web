import { sesionGuard } from './guards/sesion-guard';
import { PedidoListo } from './paginas/pedido-listo/pedido-listo';
import { AdminPedidos } from './paginas/admin-pedidos/admin-pedidos';
import { Entregar } from './paginas/entregar/entregar';
import { Routes } from '@angular/router';
import { Catalogo } from './paginas/catalogo/catalogo';
import { DetalleProducto } from './paginas/detalle-producto/detalle-producto';
import { Carrito } from './paginas/carrito/carrito';
import { NoEncontrado } from './paginas/no-encontrado/no-encontrado';
import { Inicio } from './paginas/inicio/inicio';
import { Pagos } from './paginas/pagos/pagos';
import { Login } from './paginas/login/login';
import { MiCuenta } from './paginas/mi-cuenta/mi-cuenta';
import { authGuard } from './guards/auth-guard';
import { AdminProductos } from './paginas/adminproductos/adminproductos';

export const routes: Routes = [
{ path: '', component: Inicio, title: 'Mi tienda' },
  { path: 'catalogo', component: Catalogo, title: 'Catálogo · Mi tienda' },
  { path: 'producto/:id', component: DetalleProducto, title: 'Producto · Mi tienda' },
  { path: 'carrito', component: Carrito, title: 'Carrito · Mi tienda' },
  { path: 'login', component: Login, title: 'Login · Mi tienda', data: { encabezado: false, piePagina: false } },
  {path: 'micuenta',component:MiCuenta, title: 'Mi cuenta · Mi tienda', canActivate: [sesionGuard]},
  {path: 'pagos',component:Pagos, title: 'Pagos · Mi tienda',canActivate: [sesionGuard]},
  {path: 'adminproductos',component:AdminProductos, title: 'Administrar productos · Mi tienda',canActivate: [authGuard]},
  { path: 'pedido/:id', component: PedidoListo, canActivate: [sesionGuard] },
  { path: 'adminpedidos', component: AdminPedidos, canActivate: [authGuard] },
  { path: 'entregar', component: Entregar, canActivate: [authGuard] },
  { path: '**', component: NoEncontrado, title: 'No encontrado' },

];
