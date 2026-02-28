import { useEffect, useState } from "react";
import { useParams, Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost/api/huesero";

export default function HuesDetail() {
  const { id } = useParams(); // toma el id de la URL
  const location = useLocation();
  const [huesero, setHuesero] = useState(location.state?.huesero || null);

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

  useEffect(() => {
    // Si ya venimos del listado con state, no hacemos otra petición
    if (!huesero) {
      axios
        .get(`${API_URL}/${id}`)
        .then((res) => setHuesero(res.data))
        .catch((err) => console.error(err));
    }
  }, [id, huesero]);

  if (!huesero) return <p className="text-center mt-10">Cargando...</p>;

  const imageUrl = huesero.imageUrl
    ? `http://localhost${huesero.imageUrl}`
    : "/placeholder.png";

  return (
<>
    <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "15px",
          backgroundColor: "#222",
          color: "white"
        }}
      >
        <h2>Panel de Especialistas Hueseros👑</h2>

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
      </header>
    <div className="min-h-screen bg-gray-50 text-gray-800 px-4 py-10 max-w-5xl mx-auto">
      {/* Volver */}
      <Link
        to="/hueseros"
        className="inline-block mb-6 text-emerald-600 hover:text-emerald-800 transition"
      >
        ← Volver
      </Link>

      {/* Contenedor principal */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row gap-6">
        {/* Imagen */}
        <div className="md:w-1/2 flex justify-center items-center bg-gray-100">
          <img
            src={imageUrl}
            alt={huesero.nameci ?? huesero.name}
            className="h-80 w-full object-cover rounded-2xl shadow-md"
          />
        </div>

        {/* Información */}
        <div className="md:w-1/2 p-6 flex flex-col gap-3">
          <h1 className="text-3xl font-bold text-emerald-700">
            {huesero.name}
          </h1>
          <h2 className="text-xl italic text-gray-500 mb-4">
            {huesero.nameci}
          </h2>

          <div className="space-y-2">
            {huesero.topic && (
              <p>
                <span className="font-semibold">Tema: </span>
                {huesero.topic}
              </p>
            )}
            {huesero.cause && (
              <p>
                <span className="font-semibold">Causa: </span>
                {huesero.cause}
              </p>
            )}
            {huesero.simp && (
              <p>
                <span className="font-semibold">Simp: </span>
                {huesero.simp}
              </p>
            )}
            {huesero.solution && (
              <p>
                <span className="font-semibold">Solución: </span>
                {huesero.solution}
              </p>
            )}
            {huesero.status && (
              <p>
                <span className="font-semibold">Estado: </span>
                <span
                  className={`px-2 py-1 rounded text-white ${
                    huesero.status.toLowerCase() === "activo"
                      ? "bg-emerald-600"
                      : "bg-gray-400"
                  }`}
                >
                  {huesero.status}
                </span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
