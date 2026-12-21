# MUYU · Tienda web

Frontend de **MUYU**, una tienda en línea de café ecuatoriano (Loja e Intag) hecha con **Angular**. Proyecto final de *Desarrollo Web 2* · Tecnología en Desarrollo de Software, jornada nocturna.

Autor: **[TU NOMBRE]** · Docente: Tnlgo. Joel Caza Orrala

Este repositorio contiene solo la interfaz. La API (Express + PostgreSQL) está en el repositorio **muyu-api**:
https://github.com/johannluzonn-sketch/muyu-api

## Qué permite hacer

**Cliente**
- Ver el catálogo, **buscar por texto** y **filtrar por categoría** (formulario reactivo).
- Ver el detalle de un producto y agregarlo al carrito.
- Registrarse e iniciar sesión (JWT).
- Pagar con tarjeta (pago **simulado**: los datos de la tarjeta no se envían ni se guardan) eligiendo el banco emisor.
- Recibir un **comprobante** imprimible con base imponible, IVA y total.
- Seguir su pedido en 4 etapas: *Pedido recibido, Entregado al transportista, En reparto, Entregado*, con fecha de cada cambio y fecha estimada de entrega.

**Administrador**
- CRUD de **productos** y de **categorías** (borrado lógico).
- Panel de **pedidos**: avanza el estado de cada pedido y define la entrega estimada.
- **Reportes** descargables en Excel y PDF: ventas por fecha, ventas por producto, pedidos por estado, tributario y stock bajo.

## Tecnologías

- Angular (componentes standalone, signals, nuevo control de flujo `@if` / `@for`)
- Formularios reactivos con validaciones propias (cédula/RUC, tarjeta con algoritmo de Luhn, vencimiento)
- HttpClient con interceptor que agrega el token JWT, y guards de ruta (sesión y rol administrador)
- Diseño responsive y accesible (etiquetas, `aria-*`, foco visible, `prefers-reduced-motion`). Lighthouse de accesibilidad: 100 en Catálogo, Pago y Login.

## Requisitos

- Node.js (versión LTS reciente) y npm
- La API de MUYU corriendo en `http://localhost:3000`

## Instalación y ejecución

```bash
git clone https://github.com/johannluzonn-sketch/muyu-web.git
cd muyu-web
npm install
npm start
```

La aplicación queda en **http://localhost:4200**.

La URL de la API se define en `src/app/config.ts` (`APP_URL`). Si la API corre en otro puerto o servidor, se cambia ahí.

## Estructura

```
src/app/
├── paginas/        # Pantallas: inicio, catalogo, carrito, pagos, pedido-listo,
│                   #   mi-cuenta, login, registro y las de administración
├── servicios/      # Acceso a la API (auth, tienda, pedidos, admin)
├── guards/         # Protección de rutas por sesión y por rol
├── interceptores/  # Agrega el token JWT a cada petición
└── modelos/        # Interfaces TypeScript
public/img/         # Imágenes de marca
```

## Probar el flujo completo

1. Levantar la base de datos y la API (ver el README de muyu-api).
2. Registrar un cliente en `/registro` o ingresar con el administrador de prueba.
3. Agregar productos al carrito → **Continuar al pago** → completar cédula/RUC, banco y datos de tarjeta (ej. `4111 1111 1111 1111`, vence `12/30`, CVV `123`).
4. Ver el **comprobante** y el seguimiento.
5. Con el administrador, ir a **Pedidos** y usar *Pasar a…*: el cliente verá el nuevo estado en su comprobante.
6. En **Reportes**, descargar un reporte en Excel o PDF.

El usuario administrador de prueba (solo para el entorno local de evaluación) se describe en el README de la API.
