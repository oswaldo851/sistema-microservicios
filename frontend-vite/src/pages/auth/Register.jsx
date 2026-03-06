import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const [data, setData] = useState({
    role: "",
    email: "",
    password: "",
    password_confirmation: "",
    target: "",
  });
  const handleGoogleLogin = () => {
    if (!data.role) return;
    window.location.href = `http://localhost/oauth2/authorization/google?role=${data.role}`;
  };

  const [modalError, setModalError] = useState(null);
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);
  const [isPrefilledRole, setIsPrefilledRole] = useState(false);

  useEffect(() => {
    document.title = "Registro";

    const params = new URLSearchParams(window.location.search);
    const roleParam = params.get("role");
    const targetParam = params.get("target");

    const mapRole = {
      hueseros: "bonesetter",
      huesero: "bonesetter",
      herbolarios: "herbalist",
      herbolario: "herbalist",
      admin: "admin",
      front: "front",
    };

    if (roleParam) {
      const normalized = roleParam.toLowerCase().replace(/\s+/g, "");
      const slug = mapRole[normalized] ?? normalized;
      setData((prev) => ({ ...prev, role: slug }));
      setIsPrefilledRole(true);
    }

    if (targetParam) {
      setData((prev) => ({ ...prev, target: targetParam }));
    }
  }, []);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setErrors({});

    const endpoint = "http://localhost/api/auth/register";

    try {
      const res = await axios.post(endpoint, data);

      const { token, ...user } = res.data;

      // Guardar token
      localStorage.setItem("token", token);

      // Guardar usuario
      localStorage.setItem("user", JSON.stringify(user));

      alert("Registro exitoso 🌱");

      // 🔥 Redirección automática por rol
      if (user.role === "ROLE_ADMIN") {
        navigate("/dashboard");
      } else if (user.role === "ROLE_BONESETTER") {
        navigate("/pending");
      } else if (user.role === "ROLE_HERBALIST") {
        navigate("/pendingher");
      } else if (user.role === "ROLE_USER") {
        navigate("/home");
      } else {
        navigate("/");
      }

    } catch (err) {
      if (err.response?.data?.message) {
        setModalError(err.response.data.message);
      } else {
        setModalError("Ocurrió un error inesperado");
      }
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">

      {/* Panel izquierdo */}
      <div className="hidden lg:flex flex-col justify-center px-24 bg-gradient-to-br from-emerald-900 to-emerald-700 text-white">
        <h1 className="text-3xl font-semibold mb-4">Medicina Tradicional 🌿</h1>
        <p className="text-emerald-100">
          Únete a una comunidad basada en la sabiduría ancestral.
        </p>
      </div>

      {/* Panel derecho */}
      <div className="flex items-center justify-center px-6">
        <form
          onSubmit={submit}
          className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 space-y-5"
        >
          <h2 className="text-2xl font-semibold text-emerald-900 text-center">
            Crear cuenta
          </h2>

          {/* Role */}
          <div>
            <label className="block text-sm font-medium">Rol</label>
            <select
              name="role"
              value={data.role}
              onChange={handleChange}
              disabled={isPrefilledRole}
              className="mt-1 w-full rounded-xl border p-2"
              required
            >
              <option value="">-- Selecciona --</option>
              <option value="bonesetter">Huesero</option>
              <option value="herbalist">Herbolario</option>
              <option value="admin">Admin</option>
              <option value="front">Usuario</option>
            </select>
            {errors.role && <p className="text-red-500 text-sm">{errors.role}</p>}
          </div>

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Correo electrónico"
            value={data.email}
            onChange={handleChange}
            className="w-full rounded-xl border p-2"
            required
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={data.password}
            onChange={handleChange}
            className="w-full rounded-xl border p-2"
            required
          />

          {/* Confirm */}
          <input
            type="password"
            name="password_confirmation"
            placeholder="Confirmar contraseña"
            value={data.password_confirmation}
            onChange={handleChange}
            className="w-full rounded-xl border p-2"
            required
          />

          <button
            disabled={processing}
            className="w-full bg-emerald-700 text-white py-3 rounded-xl hover:bg-emerald-800"
          >
            {processing ? "Creando..." : "Crear cuenta"}
          </button>
          <div className="flex items-center gap-3 my-2">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-xs text-gray-400">o</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={!data.role}
            className={`w-full flex items-center justify-center gap-3 py-3 rounded-xl border transition
            ${
              data.role
              ? "bg-white hover:bg-gray-50 border-gray-300 shadow-sm hover:shadow-md"
              : "bg-gray-100 border-gray-200 cursor-not-allowed opacity-60"
            }`}
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              className="w-5 h-5"
            />

            <span className="text-sm font-medium text-gray-700">
              Continuar con Google
            </span>
          </button>

          {!data.role && (
            <p className="text-xs text-gray-400 text-center">
              Selecciona un rol para continuar con Google
            </p>
          )}

          <p className="text-center text-sm">
            ¿Ya tienes cuenta?{" "}
            <Link to="/login" className="text-emerald-700 underline">
              Inicia sesión
            </Link>
          </p>
        </form>
      </div>

      {modalError && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl animate-fade-in">
      
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
                <span className="text-2xl text-emerald-700">🌿</span>
              </div>

              <h3 className="text-lg font-semibold text-emerald-900 mb-2">
                Atención
              </h3>

              <p className="text-sm text-gray-600 mb-6">
                {modalError}
              </p>

              <button
                onClick={() => setModalError(null)}
                className="rounded-xl bg-emerald-700 px-6 py-2 text-white text-sm font-medium hover:bg-emerald-800 transition"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

