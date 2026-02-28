import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const API_HERBOS = "http://localhost/api/herbalist/herbolarios";

export default function CreateHerbolario() {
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
    Name: "",
    Name_ci: "",
    toxi: "",
    efec: "",
    sinon: "",
    use: "",
    Topic: "",
  });

  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    setForm({ ...form, image: file });
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    // Validación simple frontend
    if (!form.Name || !form.Topic || !form.image) {
      setErrors({ form: "Todos los campos obligatorios deben llenarse" });
      return;
    }

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (value) formData.append(key, value);
      });

      await axios.post(API_HERBOS, formData, {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

      alert("🌿 Registro guardado correctamente");

      setForm({
        image: null,
        Name: "",
        Name_ci: "",
        toxi: "",
        efec: "",
        sinon: "",
        use: "",
        Topic: "",
      });
      setPreview(null);

    } catch (error) {
  if (error.response?.data?.message) {
    setErrors({ api: error.response.data.message });
  } else {
    setErrors({ api: "Error inesperado del servidor" });
  }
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
        {/* HEADER */}
        <div className="p-8 bg-gradient-to-r from-emerald-600 to-teal-500 rounded-t-3xl text-white">
          <h3 className="text-2xl font-bold">
            🌿 Nuevo registro de enfermedad tratada por herbolarios
          </h3>
          <p className="opacity-80 text-sm">
            Medicina tradicional & conocimiento ancestral
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* IMAGEN */}
          <div className="md:col-span-2 flex justify-center">
            <label className="cursor-pointer">
              <input type="file" hidden accept="image/*" onChange={handleImage} />
              <div
                className="w-40 h-40 rounded-full border-4 border-dashed border-white/40 flex items-center justify-center text-white bg-cover bg-center"
                style={{ backgroundImage: preview ? `url(${preview})` : "none" }}
              >
                {!preview && <span>📷 Subir imagen</span>}
              </div>
            </label>
          </div>

          {[
            ["Name", "Enfermedad"],
            ["Name_ci", "Nombre científico"],
            ["toxi", "Tipo de toxicidad"],
            ["efec", "Efectos"],
            ["sinon", "Sinónimo"],
            ["use", "Usos"],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="text-white text-sm">{label}</label>
              <input
                name={key}
                value={form[key]}
                onChange={handleChange}
                className="w-full mt-1 px-4 py-2 rounded-xl bg-white/20 border border-white/30 text-white"
                required
              />
            </div>
          ))}

          {/* DESCRIPCIÓN */}
          <div className="md:col-span-2">
            <label className="text-white text-sm">Descripción</label>
            <textarea
              name="Topic"
              rows={5}
              value={form.Topic}
              onChange={handleChange}
              className="w-full mt-1 px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white"
              required
            />
          </div>

          {/* ERRORES */}
          {errors.form && (
            <p className="md:col-span-2 text-red-300 text-sm">{errors.form}</p>
          )}
          {errors.api && (
            <p className="md:col-span-2 text-red-300 text-sm">{errors.api}</p>
          )}

          {/* BOTONES */}
          <div className="md:col-span-2 flex justify-center gap-4 mt-6">
            <button
              type="reset"
              onClick={() => {
                setForm({
  image: null,
  Name: "",
  Name_ci: "",
  toxi: "",
  efec: "",
  sinon: "",
  use: "",
  Topic: "",
});

                setPreview(null);
              }}
              className="px-6 py-2 rounded-xl bg-white/10 text-white hover:bg-white/20"
            >
              Restablecer
            </button>
            <Link
                        to="/pendingher"
                        className="px-6 py-2 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700"
                      >
                        Regresar
                      </Link>

            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700"
            >
              Guardar registro
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
