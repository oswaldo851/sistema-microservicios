import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

/* =========================
   AXIOS INSTANCE GLOBAL
========================= */
const api = axios.create({
  baseURL: "http://localhost", // ⚠️ Ajusta a tu puerto real de Spring
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* =========================
   COMPONENTE LOGIN
========================= */

export default function Login({ canResetPassword = true }) {

  const [data, setData] = useState({
    email: "",
    password: "",
    remember: false,
    role: "",
  });

  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    document.title = "Iniciar sesión";
  }, []);

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setData({
      ...data,
      [name]: type === "checkbox" ? checked : value,
    });
  };
  const handleGoogleLogin = () => {
    window.location.href = "http://localhost/oauth2/authorization/google";
  };

  const submit = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setErrors({});
    setStatus("");

    try {
      const res = await api.post("/api/auth/login", {
        email: data.email,
        password: data.password,
      });

      const { token, ...user } = res.data;

      // Guardar token
      localStorage.setItem("token", token);

      // Guardar usuario sin password
      localStorage.setItem("user", JSON.stringify(user));

      setStatus("Bienvenido 🌱");

      // Redirección por rol
      if (user.role === "ROLE_ADMIN") {
        navigate("/dashboard");
      } else if (user.role === "ROLE_BONESETTER") {
        navigate("/pending");
      }else if (user.role === "ROLE_HERBALIST") {
        navigate("/pendingher");
      }else if (user.role === "ROLE_USER") {
        navigate("/home");
      } else {
        navigate("/");
      }

    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        setStatus("Credenciales incorrectas");
      }
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="h-screen grid grid-cols-1 lg:grid-cols-2 bg-gradient-to-br from-amber-50 via-emerald-50 to-stone-100">

      <div className="hidden lg:flex flex-col justify-center px-16 bg-gradient-to-br from-emerald-900 to-emerald-700 text-white">
        <h1 className="text-3xl font-semibold mb-4">Medicina Tradicional 🌿</h1>
        <p>Un espacio digital creado con respeto por la sabiduría ancestral.</p>
      </div>

      <div className="flex items-center justify-center px-6">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 space-y-5">

          <div className="text-center">
            <div className="mx-auto h-14 w-14 flex items-center justify-center rounded-full bg-emerald-100 text-2xl">
              🌿
            </div>
            <h2 className="mt-4 text-2xl font-semibold text-emerald-900">
              Bienvenido
            </h2>
          </div>

          {status && (
            <div className="rounded-lg bg-emerald-50 px-4 py-2 text-sm text-emerald-700">
              {status}
            </div>
          )}

          <form onSubmit={submit} className="space-y-5">

            <div>
              <label className="text-sm font-medium">Correo electrónico</label>
              <input
                type="email"
                name="email"
                value={data.email}
                onChange={handleChange}
                className="mt-1 w-full rounded-xl border p-2"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium">Contraseña</label>
              <input
                type="password"
                name="password"
                value={data.password}
                onChange={handleChange}
                className="mt-1 w-full rounded-xl border p-2"
                required
              />
            </div>

            <button
              disabled={processing}
              className="w-full bg-emerald-700 text-white py-3 rounded-xl hover:bg-emerald-800"
            >
              {processing ? "Ingresando..." : "Ingresar"}
            </button>
            <div className="flex items-center gap-3 my-2">
              <div className="flex-1 h-px bg-gray-200"></div>
              <span className="text-xs text-gray-400">o</span>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border bg-white hover:bg-gray-50 border-gray-300 shadow-sm hover:shadow-md"
              >
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  className="w-5 h-5"
                  />

                <span className="text-sm font-medium text-gray-700">
                  Continuar con Google
                </span>
            </button>

            <p className="text-center text-sm">
              ¿Aun no tienes cuenta?{" "}
              <Link to="/register" className="text-emerald-700 underline">
                Registrarse
              </Link>
            </p>
          </form>
          <div className="text-center text-xs text-emerald-800 pt-4">
            La sabiduría ancestral vive en cada persona 🌱
          </div>

        </div>
      </div>
    </div>
  );
}
