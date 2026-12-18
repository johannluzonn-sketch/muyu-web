export interface Producto {
    imagen: string | null;
    id: number;
    nombre: string;
    stock: number;
    descripcion: string;
    precio: number;
    categoria: string;
}


export interface ProductoApi {
    imagen_url: string | null;
    id: number;
    nombre: string;
    precio: string;        // PostgreSQL manda NUMERIC como texto: "19.99"
    stock: number;
    categoria_id: number;
    categoria: string;     // viene del JOIN con categorias
}

export interface Categoria {
    id: number;
    nombre: string;
}

export interface ProductoNuevo{
    imagen_url: string | null;
    nombre: string;
    stock:number;
    precio:number;
    categoria_id:number;
}
