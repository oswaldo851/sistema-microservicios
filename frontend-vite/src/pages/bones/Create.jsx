import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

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

const API_UPLOAD = "http://localhost/api/images"; 
const API_BONES = "http://localhost/api/bonesetter";

export default function CreateBonesetter() {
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
    firstName: "",
    lastName: "",
    gender: "",
    state: "",
    birthDate: "",
    experienceYears: "",
    agreement: "",
    contactForm: "",
    municipality: "",
    status: "",
    bio: "",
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

    if (!form.firstName || !form.bio || !form.image) {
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
        firstName: form.firstName,
        lastName: form.lastName,
        bio: form.bio,
        gender: form.gender,
        state: form.state,
        birthDate: form.birthDate,
        experienceYears: form.experienceYears,
        agreement: form.agreement,
        contactForm: form.contactForm,
        municipality: form.municipality,
        status: form.status,
        image: imageUrl,
      };

      //mandar token al servidor
await axios.post(API_BONES, jsonData, {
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
          <h3 className="text-2xl font-bold">🌿 Nuevo registro huesero</h3>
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
            ["firstName", "Nombre"],
            ["lastName", "Apellido"],
            ["status", "Status"],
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

          {/* Fecha nacimiento */}
          <div>
            <label className="block text-sm text-white/70 mb-1">
              Fecha de nacimiento
            </label>
            <input
              type="date"
              name="birthDate"
              value={form.birthDate}
              onChange={handleChange}
              className="w-full rounded-xl px-4 py-3 text-white bg-white/20 border border-white/30"
              required
            />
          </div>

          {/* Experiencia */}
          <div>
            <label className="block text-sm text-white/70 mb-1">
              Años de experiencia
            </label>
            <input
              type="number"
              name="experienceYears"
              value={form.experienceYears}
              onChange={handleChange}
              className="w-full rounded-xl px-4 py-3 text-white bg-white/20 border border-white/30"
              required
            />
          </div>

          {/* Estado */}
          <select
            name="state"
            value={form.state}
            onChange={(e) =>
              setForm(prev => ({
                ...prev,
                state: e.target.value,
                municipality: '',
                agreement: false
              }))
            }
            className="w-full rounded-xl px-4 py-3 text-white bg-white/20 border border-white/30"
            required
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
            name="municipality"
            value={form.municipality}
            disabled={!form.state}
            onChange={handleChange}
            className="w-full rounded-xl px-4 py-3 text-white bg-white/20 border border-white/30"
            required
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
            name="agreement"
            value={form.agreement}
            disabled={!form.municipality}
            onChange={handleChange}
            className="w-full rounded-xl px-4 py-3 text-white bg-white/20 border border-white/30"
            required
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

          <div className="md:col-span-2">
            <label className="text-white text-sm">Descripción</label>
            <textarea
              name="bio"
              rows={5}
              value={form.bio}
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
