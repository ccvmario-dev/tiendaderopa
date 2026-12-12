import { collection, deleteDoc, doc, getDoc, onSnapshot, setDoc, writeBatch } from "firebase/firestore";
import { useEffect, useState } from "react";
import { mensajeError } from "../firebase/errores";
import { db } from "../firebase/firebase";

export const NOMBRE_TIENDA = "Moda Urbana";

export const CATEGORIAS = ["Camisetas", "Pantalones", "Chaquetas", "Vestidos", "Accesorios"] as const;

export type Categoria = (typeof CATEGORIAS)[number];

export const EMOJIS: Record<Categoria, string> = {
  Camisetas: "👕",
  Pantalones: "👖",
  Chaquetas: "🧥",
  Vestidos: "👗",
  Accesorios: "🧢",
};

export type Producto = {
  codigo: string;
  nombre: string;
  categoria: Categoria;
  talla: string;
  precio: number;
  stock: number;
};

const PRODUCTOS_EJEMPLO: Producto[] = [
  { codigo: "C001", nombre: "Camiseta básica de algodón", categoria: "Camisetas", talla: "S, M, L, XL", precio: 39.9, stock: 25 },
  { codigo: "C002", nombre: "Polo oversize estampado", categoria: "Camisetas", talla: "S, M, L", precio: 49.9, stock: 18 },
  { codigo: "P001", nombre: "Jean slim azul", categoria: "Pantalones", talla: "28, 30, 32, 34", precio: 119.9, stock: 12 },
  { codigo: "P002", nombre: "Pantalón jogger gris", categoria: "Pantalones", talla: "S, M, L", precio: 89.9, stock: 15 },
  { codigo: "J001", nombre: "Casaca de jean", categoria: "Chaquetas", talla: "S, M, L", precio: 159.9, stock: 8 },
  { codigo: "J002", nombre: "Chaqueta cortaviento", categoria: "Chaquetas", talla: "M, L, XL", precio: 139.9, stock: 10 },
  { codigo: "V001", nombre: "Vestido floral largo", categoria: "Vestidos", talla: "S, M, L", precio: 129.9, stock: 9 },
  { codigo: "V002", nombre: "Vestido negro corto", categoria: "Vestidos", talla: "S, M", precio: 99.9, stock: 0 },
  { codigo: "A001", nombre: "Gorra urbana", categoria: "Accesorios", talla: "Única", precio: 29.9, stock: 30 },
];


// ---- Firestore: colección "productos" (el código de la prenda es el id del documento) ----
const coleccion = collection(db, "productos");
let productos: Producto[] = [];
let escuchando = false;

const oyentes = new Set<() => void>();

function avisar() {
  oyentes.forEach((f) => f());
}

function suscribir(funcion: () => void) {
  oyentes.add(funcion);
  return () => {
    oyentes.delete(funcion);
  };
}

// La primera vez que se usa la base, sube los productos de ejemplo
async function sembrarSiHaceFalta() {
  const marca = doc(db, "config", "semilla");
  if ((await getDoc(marca)).exists()) return;
  const lote = writeBatch(db);
  PRODUCTOS_EJEMPLO.forEach((p) => lote.set(doc(coleccion, p.codigo), p));
  lote.set(marca, { listo: true });
  await lote.commit();
}

function empezarAEscuchar() {
  if (escuchando) return;
  escuchando = true;
  sembrarSiHaceFalta().catch((e) => console.warn("No se pudo crear los productos de ejemplo", e));
  onSnapshot(
    coleccion,
    (snap) => {
      productos = snap.docs
        .map((d) => d.data() as Producto)
        .sort((a, b) => a.codigo.localeCompare(b.codigo));
      avisar();
    },
    (e) => {
      escuchando = false;
      alert(mensajeError(e));
    }
  );
}

export function buscarProducto(codigo: string) {
  return productos.find((p) => p.codigo === codigo);
}

export function crearProducto(p: Producto) {
  setDoc(doc(coleccion, p.codigo), p).catch((e) => alert(mensajeError(e)));
}

export function actualizarProducto(p: Producto) {
  setDoc(doc(coleccion, p.codigo), p).catch((e) => alert(mensajeError(e)));
}

export function eliminarProducto(codigo: string) {
  deleteDoc(doc(coleccion, codigo)).catch((e) => alert(mensajeError(e)));
}

export function listaTallas(p: Producto) {
  const tallas = p.talla.split(",").map((t) => t.trim()).filter(Boolean);
  return tallas.length ? tallas : ["Única"];
}

export function useProductos() {
  const [lista, setLista] = useState<Producto[]>(productos);

  useEffect(() => {
    empezarAEscuchar();
    setLista(productos);
    return suscribir(() => setLista(productos));
  }, []);

  return lista;
}
