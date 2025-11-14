import { useState, useEffect } from "react";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import "./index.css";

// 👉 Estas funciones deben existir en tu db.js adaptadas a productos
import {
  getAllProducts,
  addProduct,
  deleteProduct,
  updateProduct,
} from "./db";

function App() {
  const [products, setProducts] = useState([]);

  // ✅ Cargar productos al iniciar la app
  useEffect(() => {
    (async () => {
      const data = await getAllProducts();
      setProducts(data);
    })();
  }, []);

  // ✅ Agregar producto
  const handleAdd = async (product) => {
    await addProduct(product);
    setProducts(await getAllProducts());
  };

  // ✅ Eliminar producto
  const handleDelete = async (code) => {
    await deleteProduct(code);
    setProducts(await getAllProducts());
  };

  // ✅ Actualizar producto
  const handleUpdate = async (updatedProduct) => {
    await updateProduct(updatedProduct);
    setProducts(await getAllProducts());
  };

  return (
    <div className="container">
      <h2>Agregar Nuevo Producto</h2>

      <ProductForm onAdd={handleAdd} />

      <h3>Lista de Productos ({products.length})</h3>

      <ProductTable
        products={products}
        onDelete={handleDelete}
        onUpdate={handleUpdate}
      />
    </div>
  );
}

export default App;
