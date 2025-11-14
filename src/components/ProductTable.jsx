import { useState } from "react";
import editIcon from "../assets/boton-editar.png";
import deleteIcon from "../assets/borrar.png";

function ProductTable({ products, onDelete, onUpdate }) {
  const [editingCode, setEditingCode] = useState(null);
  const [editData, setEditData] = useState({});

  const startEdit = (product) => {
    setEditingCode(product.code);
    setEditData(product);
  };

  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const saveEdit = () => {
    onUpdate(editData);
    setEditingCode(null);
  };

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Código de barras</th>
          <th>Descripción</th>
          <th>Marca</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.code}>
            {editingCode === p.code ? (
              <>
                <td>{p.code}</td>
                <td>
                  <input name="description" value={editData.description} onChange={handleChange} />
                </td>
                <td>
                  <input name="brand" value={editData.brand} onChange={handleChange} />
                </td>
                <td>
                  <input name="price" value={editData.price} onChange={handleChange} />
                </td>
                <td>
                  <input name="stock" value={editData.stock} onChange={handleChange} />
                </td>
                <td>
                  <button onClick={saveEdit}>Guardar</button>
                </td>
              </>
            ) : (
              <>
                <td>{p.code}</td>
                <td>{p.description}</td>
                <td>{p.brand}</td>
                <td>${p.price}</td>
                <td>{p.stock}</td>
                <td>
                  <img
                    src={editIcon}
                    alt="Editar"
                    onClick={() => startEdit(p)}
                    className="icon-btn"
                    />
                <img
                    src={deleteIcon}
                    alt="Eliminar"
                    onClick={() => onDelete(p.code)}
                    className="icon-btn"
                />
                </td>
              </>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ProductTable;
