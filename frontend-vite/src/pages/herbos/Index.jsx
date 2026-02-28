import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost/api/herbalist/herbolarios";
const STORAGE_URL = "http://localhost/storage/";

export default function Index() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);

  /* ================= AUTH ================= */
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

  /* ================= DATA ================= */
  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setItems(res.data.herbolarios || []);
      })
      .catch((err) => {
        console.error("Error al cargar herbolarios:", err);
      });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      {/* ===== Top Bar ===== */}
      <section className="bg-emerald-700 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <h5 className="font-semibold tracking-wide">
            Medicina Tradicional
          </h5>

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 px-4 py-1 rounded text-sm"
          >
            Cerrar sesión
          </button>
        </div>
      </section>

      {/* ===== Hero ===== */}
      <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Plantas medicinales y sus usos
          </h1>
          <p className="text-lg opacity-95 max-w-2xl">
            Las plantas medicinales han sido utilizadas desde tiempos ancestrales
            para aliviar dolencias y fortalecer la salud de forma natural.
          </p>
        </div>
      </header>

      {/* ===== Breadcrumb ===== */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 text-sm text-gray-500">
          <Link to="/pendingher" className="hover:text-emerald-600">Inicio</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-700 font-medium">Plantas medicinales</span>
        </div>
      </nav>

      {/* ===== Content ===== */}
      <main className="flex-1 max-w-7xl mx-auto px-4 py-10">

        {items.length === 0 ? (
          <p className="text-center text-gray-500">
            No hay plantas medicinales para mostrar.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

            {items.map((herbolario) => (
              <div
                key={herbolario.id}
                className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
              >
                {/* IMAGEN */}
                <img
                  src={
                    herbolario.image
                      ? `${STORAGE_URL}${herbolario.image}`
                      : "/placeholder.png"
                  }
                  alt={herbolario.Name}
                  className="h-48 w-full object-cover"
                />

                {/* CONTENIDO */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-emerald-700 mb-1">
                    {herbolario.Name}
                  </h3>

                  <p className="text-sm italic text-gray-500 mb-2">
                    {herbolario.Name_ci}
                  </p>

                  <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                    {herbolario.Topic}
                  </p>

                  <Link to={`/herbos/${herbolario.id}`}>Ver detalles</Link>
                </div>
              </div>
            ))}

          </div>
        )}
      </main>


      {/* ===== Footer ===== */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <h4 className="text-lg font-semibold text-white mb-3">
            Medicina Tradicional
          </h4>
          <p className="text-sm max-w-2xl">
            Conocimientos y prácticas basadas en la experiencia de culturas
            ancestrales para el cuidado natural de la salud.
          </p>
        </div>

        <div className="border-t border-gray-700 py-4 text-center text-xs">
          © {new Date().getFullYear()} Impact. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
