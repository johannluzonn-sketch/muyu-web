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
import { AdminCategorias } from './paginas/admincategorias/admincategorias';
import { Registro } from './paginas/registro/registro';
import { AdminReportes } from './paginas/adminreportes/adminreportes';


export const routes: Routes = [
{ path: '', component: Inicio, title: 'MUYU · Café ecuatoriano' },
  { path: 'catalogo', component: Catalogo, title: 'Catálogo · MUYU ' },
  { path: 'producto/:id', component: DetalleProducto, title: 'Producto · MUYU' },
  { path: 'carrito', component: Carrito, title: 'Carrito · MUYU' },
  { path: 'login', component: Login, title: 'Login · MUYU', data: { encabezado: false, piePagina: false } },
  {path: 'micuenta',component:MiCuenta, title: 'Mi cuenta · MUYU', canActivate: [sesionGuard]},
  {path: 'pagos',component:Pagos, title: 'Pagos · MUYU',canActivate: [sesionGuard]},
  {path: 'adminproductos',component:AdminProductos, title: 'Administrar productos · MUYU',canActivate: [authGuard]},
  {path: 'admincategorias',component:AdminCategorias, title: 'Administrar categorías · MUYU',canActivate: [authGuard]},
  { path: 'pedido/:id', component: PedidoListo, canActivate: [sesionGuard] },
  { path: 'adminpedidos', component: AdminPedidos, canActivate: [authGuard] },
  { path: 'entregar', component: Entregar, canActivate: [authGuard] },
  { path: 'registro', component: Registro, title: 'Crear cuenta · MUYU', data: { encabezado: false, piePagina: false } },
  { path: 'adminreportes', component: AdminReportes, title: 'Reportes · MUYU', canActivate: [authGuard] },
  { path: '**', component: NoEncontrado, title: 'No encontrado' },

];


