import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const API_UPLOAD = "http://localhost/api/uploads"; // Cambiado a 8080
const API_HERBOS = "http://localhost/api/huesero";

export default function CreateHuesero() {
  //enviamos token al backend auth
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  
    useEffect(() => {
      const token = localStorage.getItem("token");
  
      if (!token) {
        navigate("/login");
      }
    }, [navigate]);
  
    const handleLogout = () => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login");
    };

  const [form, setForm] = useState({
    image: null,
    name: "",
    nameci: "",
    cause: "",
    simp: "",
    solution: "",
    status: "",
    topic: "",
  });

  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setForm({ ...form, image: file });
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    if (!form.name || !form.topic || !form.image) {
      setErrors({ form: "Nombre, descripción e imagen son obligatorios" });
      return;
    }

    try {
      /* 📤 SUBIR IMAGEN */
      const imageData = new FormData();
      imageData.append("file", form.image);

      const uploadResponse = await axios.post(API_UPLOAD, imageData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const imageUrl = uploadResponse.data.url;

      /* 🧾 GUARDAR REGISTRO */
      const jsonData = {
        name: form.name,
        nameci: form.nameci,
        topic: form.topic,
        cause: form.cause,
        simp: form.simp,
        solution: form.solution,
        status: form.status,
        image: imageUrl,
      };

      //mandar token al servidor

await axios.post(API_HERBOS, jsonData, {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

      alert("🌿 Registro guardado con éxito");
      navigate("/");

    } catch (error) {
      console.error("Error completo:", error);
      const msg =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Error desconocido";
      setErrors({ api: `Error al guardar: ${msg}` });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 to-teal-800 flex justify-center p-6">
      <div className="w-full max-w-4xl bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl">
      {/* 🔥 Botón cerrar sesión */}
        <button
          onClick={handleLogout}
          style={{
            padding: "8px 15px",
            backgroundColor: "red",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          Cerrar sesión
        </button>
        <div className="p-8 bg-gradient-to-r from-emerald-600 to-teal-500 rounded-t-3xl text-white">
          <h3 className="text-2xl font-bold">🌿 Nuevo registro herbolario</h3>
        </div>

        <form onSubmit={handleSubmit} className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* IMAGEN */}
          <div className="md:col-span-2 flex justify-center">
            <label className="cursor-pointer">
              <input type="file" hidden accept="image/*" onChange={handleImage} />
              <div
                className="w-40 h-40 rounded-full border-4 border-dashed border-white/40 flex items-center justify-center text-white bg-cover bg-center"
                style={{ backgroundImage: preview ? `url(${preview})` : "none" }}
              >
                {!preview && <span>📷 Subir Foto</span>}
              </div>
            </label>
          </div>

          {[
            ["name", "Enfermedad"],
            ["nameci", "Nombre científico"],
            ["cause", "Causas"],
            ["simp", "Efectos"],
            ["solution", "Solución"],
            ["status", "Estado"],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="text-white text-sm">{label}</label>
              <input
                name={key}
                value={form[key]}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-2 rounded-xl bg-white/20 border border-white/30 text-white"
              />
            </div>
          ))}

          <div className="md:col-span-2">
            <label className="text-white text-sm">Descripción</label>
            <textarea
              name="topic"
              rows={5}
              value={form.topic}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white"
            />
          </div>

          {errors.form && (
            <p className="md:col-span-2 text-red-300 font-bold text-center">
              {errors.form}
            </p>
          )}

          {errors.api && (
            <p className="md:col-span-2 text-red-300 font-bold text-center bg-red-900/50 p-2 rounded">
              {errors.api}
            </p>
          )}

          <div className="md:col-span-2 flex justify-center gap-4 mt-6">
            <Link to="/" className="px-6 py-2 rounded-xl bg-white/10 text-white">
              Cancelar
            </Link>
            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700"
            >
              Guardar Registro
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
