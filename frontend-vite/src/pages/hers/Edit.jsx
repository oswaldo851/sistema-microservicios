import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

const API = "http://localhost/api/herbalist/herbalists";

function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    image: null,
    name: "",
    first_name: "",
    bio: "",
    gender: "Masculino",
    state: "",
    municipality: "",
    birth_date: "",
    experience_years: "",
    agreement: "",
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);

  /* 🔐 Auth check */
  useEffect(() => {
    if (!token) navigate("/login");
  }, [token, navigate]);

  /* 📥 Load existing data */
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${API}/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = res.data;

        setForm({
          image: null,
          name: data.name,
          first_name: data.first_name,
          bio: data.bio,
          gender: data.gender,
          state: data.state,
          municipality: data.municipality,
          birth_date: data.birth_date,
          experience_years: data.experience_years,
          agreement: data.agreement,
        });

        if (data.image) {
          setPreview(`http://localhost/storage/imagenes/herbolarios/${data.image}`);
        }

        setLoading(false);
      } catch (err) {
        console.error(err);
        alert("❌ Error al cargar el perfil");
        navigate("/pendingher");
      }
    };

    fetchData();
  }, [id, token, navigate]);

  /* ♻️ Cleanup preview */
  useEffect(() => {
    return () => preview && preview.startsWith("blob:") && URL.revokeObjectURL(preview);
  }, [preview]);

  /* 💾 Update */
  const actualizar = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        if (value !== null && value !== "") {
          formData.append(key, value);
        }
      });

      await axios.post(`${API}/${id}?_method=PUT`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("✅ Perfil actualizado y enviado a revisión");
      navigate("/pendingher");

    } catch (error) {
      console.error(error);
      alert("❌ Error al actualizar perfil");
    }
  };

  if (loading) {
    return <p className="text-center text-white mt-10">Cargando...</p>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-800 to-emerald-700 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-6xl"
      >
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden">

          {/* HEADER */}
          <div className="p-10 bg-gradient-to-r from-emerald-600 to-teal-500">
            <h1 className="text-4xl font-bold text-white">Editar Perfil</h1>
            <p className="text-emerald-100 mt-2">
              Al actualizar tu perfil, será enviado nuevamente a revisión.
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={actualizar} className="p-10 grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Imagen */}
            <div className="md:col-span-2">
              <label className="block text-white/80 mb-2">
                Fotografía del experto
              </label>

              {preview && (
                <img
                  src={preview}
                  alt="preview"
                  className="w-32 h-32 object-cover rounded-xl mb-4"
                />
              )}

              <input
                type="file"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  setForm((prev) => ({ ...prev, image: file }));
                  setPreview(URL.createObjectURL(file));
                }}
                className="w-full text-white"
              />
            </div>

            {[
              ["name", "Nombre"],
              ["first_name", "Apellido paterno"],
              ["birth_date", "Fecha de nacimiento", "date"],
              ["experience_years", "Años de experiencia", "number"],
            ].map(([key, label, type = "text"]) => (
              <div key={key}>
                <label className="block text-white/70 mb-1">{label}</label>
                <input
                  type={type}
                  value={form[key]}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, [key]: e.target.value }))
                  }
                  className="w-full rounded-xl px-4 py-3 bg-white/20 text-white"
                  required
                />
              </div>
            ))}

            {/* Gender */}
            <select
              value={form.gender}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, gender: e.target.value }))
              }
              className="w-full rounded-xl bg-white/20 text-white px-4 py-3"
              required
            >
              <option className="text-black">Masculino</option>
              <option className="text-black">Femenino</option>
              <option className="text-black">Otro</option>
            </select>

            {/* Bio */}
            <textarea
              rows={5}
              value={form.bio}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, bio: e.target.value }))
              }
              className="md:col-span-2 w-full rounded-xl bg-white/20 text-white px-4 py-4"
              required
            />

            <button
              type="submit"
              className="md:col-span-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold"
            >
              Actualizar perfil
            </button>

          </form>
        </div>
      </motion.div>
    </div>
  );
}

export default Edit;
