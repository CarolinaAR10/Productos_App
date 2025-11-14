// src/db.js
import { openDB } from "idb";

const DB_NAME = "ProductosDB";
const STORE_NAME = "productos";

// Inicializa la base de datos y crea el almacén si no existe
export async function initDB() {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        // Usamos 'code' como clave primaria, porque así lo maneja tu formulario
        db.createObjectStore(STORE_NAME, { keyPath: "code" });
      }
    },
  });
}

// Obtener todos los productos
export async function getAllProducts() {
  const db = await initDB();
  return await db.getAll(STORE_NAME);
}

// Agregar producto
export async function addProduct(product) {
  const db = await initDB();
  await db.put(STORE_NAME, product);
}

// Eliminar producto por código
export async function deleteProduct(code) {
  const db = await initDB();
  await db.delete(STORE_NAME, code);
}

// Actualizar producto existente
export async function updateProduct(product) {
  const db = await initDB();
  await db.put(STORE_NAME, product);
}
