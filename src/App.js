import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [formData, setFormData] = useState({
    nombre: "",
    grupo: "",
    motivo: "",
    fecha: ""
  });

  const [justificantes, setJustificantes] = useState([]);

  // Cargar los justificantes desde json-server
  useEffect(() => {
    axios.get("http://localhost:3001/justificantes")
      .then((res) => setJustificantes(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Enviar los datos al backend
    axios.post("http://localhost:3001/justificantes", formData)
      .then((res) => {
        setJustificantes([...justificantes, res.data]); // agregar a la lista
        setFormData({ nombre: "", grupo: "", motivo: "", fecha: "" }); // limpiar formulario
      })
      .catch((err) => console.error(err));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Formulario de Justificante</h1>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <div>
          <label>Nombre: </label>
          <input
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Grupo: </label>
          <input
            name="grupo"
            value={formData.grupo}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Motivo: </label>
          <input
            name="motivo"
            value={formData.motivo}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Fecha de ausencia: </label>
          <input
            type="date"
            name="fecha"
            value={formData.fecha}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" style={{ marginTop: "10px" }}>Enviar Justificante</button>
      </form>

      <h2>Justificantes enviados</h2>
      <ul>
        {justificantes.map((j, index) => (
          <li key={index}>
            {j.nombre} - {j.grupo} - {j.motivo} - {j.fecha}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
