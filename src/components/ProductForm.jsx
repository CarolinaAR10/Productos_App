import { useState } from "react";

function ProductForm({ onAdd }) {
  const [formData, setFormData] = useState({
    code: "",
    description: "",
    brand: "",
    price: "",
    stock: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.code || !formData.description) {
      alert("Completa todos los campos obligatorios.");
      return;
    }

    onAdd(formData);
    setFormData({ code: "", description: "", brand: "", price: "", stock: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        name="code"
        placeholder="Código de barras"
        value={formData.code}
        onChange={handleChange}
        required
      />
      <input
        name="description"
        placeholder="Descripción"
        value={formData.description}
        onChange={handleChange}
        required
      />
      <input
        name="brand"
        placeholder="Marca"
        value={formData.brand}
        onChange={handleChange}
      />
      <input
        name="price"
        type="number"
        placeholder="Precio"
        value={formData.price}
        onChange={handleChange}
      />
      <input
        name="stock"
        type="number"
        placeholder="Stock"
        value={formData.stock}
        onChange={handleChange}
      />
      <button type="submit">Agregar</button>
    </form>
  );
}

export default ProductForm;
