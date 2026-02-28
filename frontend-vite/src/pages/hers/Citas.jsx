import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios';
import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom"; // opcional

const statesWithMunicipalities = {
  "Aguascalientes": ["Aguascalientes", "Asientos", "Calvillo"],
  "Baja California": ["Tijuana", "Mexicali", "Ensenada"],
  "Chiapas": ["Tuxtla Gutiérrez", "San Cristóbal de las Casas", "Tapachula"],
  "Ciudad de México": ["Álvaro Obregón", "Coyoacán", "Iztapalapa", "Benito Juárez"],
  "Nuevo León": ["Monterrey", "San Pedro Garza García", "Guadalupe"],
  "Puebla": ["Puebla", "Tehuacán", "Atlixco"],
  "Veracruz": ["Veracruz", "Xalapa", "Coatzacoalcos"],
};

const MunicipalitiesWithConvenio = {
  "Calvillo": ["hospital1", "hospital2", "No quiero convenio"],
  "Asientos": ["No hay convenio"],
  "Aguascalientes": ["No hay convenio"],
  "Mexicali": ["hospital3", "hospital4", "No quiero convenio"],
  "Ensenada": ["No hay convenio"],
  "Tijuana": ["No hay convenio"],
  "Tuxtla Gutiérrez": ["hospital5", "hospital6", "No quiero convenio"],
  "San Cristóbal de las Casas": ["No hay convenio"],
  "Tapachula": ["No hay convenio"],
  "Iztapalapa": ["hospital7", "hospital8", "No quiero convenio"],
  "Benito Juárez": ["No hay convenio"],
  "Coyoacán": ["No hay convenio"],
  "Álvaro Obregón": ["No hay convenio"],
  "Monterrey": ["hospital9", "hospital10", "No quiero convenio"],
  "Guadalupe": ["No hay convenio"],
  "San Pedro Garza García": ["No hay convenio"],
  "Atlixco": ["hospital11", "hospital12", "No quiero convenio"],
  "Tehuacán": ["No hay convenio"],
  "Puebla": ["No hay convenio"],
  "Xalapa": ["hospital13", "hospital14", "No quiero convenio"],
  "Coatzacoalcos": ["No hay convenio"],
  "Veracruz": ["No hay convenio"],
};

function Create() {
  const [hasProfile, setHasProfile] = useState(false);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // 🔐 Protección de ruta
  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [navigate, token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const [form, setForm] = useState({
    image: null,
    name: '',
    first_name: '',
    bio: '',
    gender: 'Masculino',
    state: '',
    municipality: '',
    birth_date: '',
    experience_years: '',
    agreement: '',
  });

  const [preview, setPreview] = useState(null);

  useEffect(() => {
    return () => preview && URL.revokeObjectURL(preview);
  }, [preview]);

  // ===============================
  // 💾 GUARDAR PERFIL (FIX 422)
  // ===============================
  const guardar = async (e) => {
  e.preventDefault();

  const formData = new FormData();

  Object.entries(form).forEach(([key, value]) => {
    if (value !== null && value !== "" && value !== undefined) {
      if (key === "experience_years") {
        formData.append(key, Number(value));
      } else if (key === "image" && value instanceof File) {
        formData.append(key, value);
      } else if (key !== "image") {
        formData.append(key, value);
      }
    }
  });

  // 🔥 ESTO ES LA CLAVE
  if (hasProfile) {
    formData.append("_method", "PUT");
  }

  try {
    await axios.post(
      "http://localhost/api/herbalist/profile",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Perfil guardado correctamente");
  } catch (error) {
    console.error("Error backend:", error.response?.data);
    alert("Error al guardar perfil");
  }
};

  // ===============================
  // 📥 CARGAR PERFIL
  // ===============================
  useEffect(() => {
    if (!token) return;

    const cargarPerfil = async () => {
      try {
        const res = await axios.get(
          "http://localhost/api/herbalist/profile",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const data = res.data.herbalists;
        setHasProfile(true);

        setForm({
          image: null,
          name: data.name ?? '',
          first_name: data.first_name ?? '',
          bio: data.bio ?? '',
          gender: data.gender ?? 'Masculino',
          state: data.state ?? '',
          municipality: data.municipality ?? '',
          birth_date: data.birth_date ?? '',
          experience_years: data.experience_years ?? '',
          agreement: data.agreement ?? '',
        });

        if (data.image) {
          setPreview(
            `http://localhost/storage/imagenes/herbolarios/${data.image}`
          );
        }
      } catch (error) {
        if (error.response?.status === 404) {
          setHasProfile(false);
        } else {
          console.error("Error al cargar perfil", error);
        }
      }
    };

    cargarPerfil();
  }, [token]);

  // 👉 aquí sigue tu JSX


  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-800 to-emerald-700 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-6xl"
      >
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl overflow-hidden">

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
          {/* Header */}
          <div className="relative p-10 bg-gradient-to-r from-emerald-600 to-teal-500">
            <h1 className="text-4xl font-bold text-white">
  "Nuevo Experto"
</h1>
            <p className="text-emerald-100 mt-2 max-w-xl">
              Registra tus datos como especialista en medicina tradicional con
              un perfil profesional y elegante.
            </p>
            <div className="absolute right-6 top-6 text-white/20 text-7xl font-black">
              🌿
            </div>
          </div>

          {/* FORM */}
          <form onSubmit={guardar} className="p-10 grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Imagen */}
            <div className="md:col-span-2">
              <label className="block text-sm text-white/80 mb-2">
                Fotografía del experto
              </label>
              <input
  type="file"
  required={!hasProfile}
  onChange={e => {
    const file = e.target.files[0];
    if (!file) return;

    setForm(prev => ({ ...prev, image: file }));
    setPreview(URL.createObjectURL(file));
  }}
                className="w-full file:mr-4 file:rounded-full file:border-0
                file:bg-emerald-600 file:px-4 file:py-2
                file:text-white hover:file:bg-emerald-700 text-white"
              />
              {preview && (
  <div className="mt-4 flex justify-center">
    <img
      src={preview}
      alt="Preview"
      className="w-40 h-40 object-cover rounded-xl border border-white/30 shadow-lg"
    />
  </div>
)}
            </div>

            {[
              ["name", "Nombre"],
              ["first_name", "Apellido paterno"],
              ["birth_date", "Fecha de nacimiento", "date"],
              ["experience_years", "Años de experiencia", "number"],
            ].map(([key, label, type = "text"]) => (
              <div key={key}>
                <label className="block text-sm text-white/70 mb-1">
                  {label}
                </label>
                <input
                  type={type}
                  value={form[key]}
                  onChange={e =>
                    setForm(prev => ({ ...prev, [key]: e.target.value }))
                  }
                  className="w-full rounded-xl px-4 py-3 text-white bg-white/20 border border-white/30" required
                />
              </div>
            ))}

            {/* Estado */}
            <select
              value={form.state}
              onChange={e =>
                setForm(prev => ({
                  ...prev,
                  state: e.target.value,
                  municipality: '',
                  agreement: '',
                }))
              }
              className="w-full rounded-xl px-4 py-3 text-white bg-white/20 border border-white/30" required
            >
              <option value="" className="text-black bg-white">
                Selecciona un estado
              </option>
              {Object.keys(statesWithMunicipalities).map(state => (
                <option key={state} value={state} className="text-black bg-white">
                  {state}
                </option>
              ))}
            </select>

            {/* Municipio */}
            <select
              value={form.municipality}
              disabled={!form.state}
              onChange={e =>
                setForm(prev => ({ ...prev, municipality: e.target.value }))
              }
              className="w-full rounded-xl px-4 py-3 text-white bg-white/20 border border-white/30" required
            >
              <option value="" className="text-black bg-white">
                Selecciona un municipio
              </option>
              {statesWithMunicipalities[form.state]?.map(m => (
                <option key={m} value={m} className="text-black bg-white">
                  {m}
                </option>
              ))}
            </select>

            {/* Convenio */}
            <select
              value={form.agreement}
              disabled={!form.municipality}
              onChange={e =>
                setForm(prev => ({ ...prev, agreement: e.target.value }))
              }
              className="w-full rounded-xl px-4 py-3 text-white bg-white/20 border border-white/30" required
            >
              <option value="" className="text-black bg-white">
                Selecciona un convenio
              </option>
              {MunicipalitiesWithConvenio[form.municipality]?.map(c => (
                <option key={c} value={c} className="text-black bg-white">
                  {c}
                </option>
              ))}
            </select>
            <select
              value={form.gender}
              onChange={e =>
                setForm(prev => ({ ...prev, gender: e.target.value }))
              }
              className="w-full rounded-xl bg-white/20 border border-white/30 px-4 py-3 text-white" required
              >
                <option className="text-black bg-white">
                  Masculino
                </option>
                <option className="text-black bg-white">
                  Femenino
                </option>
              </select>

            {/* Bio */}
            <textarea
              rows={5}
              value={form.bio}
              onChange={e =>
                setForm(prev => ({ ...prev, bio: e.target.value }))
              }
              className="md:col-span-2 w-full rounded-2xl bg-white/20 border border-white/30 px-4 py-4 text-white" required
            />

            <button
              type="submit"
              className="md:col-span-2 mt-6 bg-emerald-600 text-white py-3 rounded-xl font-semibold"
            >
              Enviar solicitud
            </button>
            <Link
            to="/pendingher"
            className="md:col-span-2 mt-6 bg-emerald-600 text-white py-3 rounded-xl font-semibold"
          >
            Regresar
          </Link>

          </form>
        </div>
      </motion.div>
    </div>
  );
}

export default Create;



