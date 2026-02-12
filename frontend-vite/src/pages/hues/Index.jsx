import { useEffect, useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost/api/huesero";

export default function Index() {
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
  const [items, setItems] = useState([]);
  const [links, setLinks] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
  const token = localStorage.getItem("token");

  axios.get(API_URL, {
    params: Object.fromEntries(searchParams),
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  .then((res) => {
    const data = res.data;
    setItems(Array.isArray(data) ? data : data.data ?? []);
    setLinks(data.links ?? null);
  })
  .catch(console.error);

}, [searchParams]);


  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      {/* ===== Top Bar ===== */}
      <section className="bg-emerald-700 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <h5 className="font-semibold tracking-wide">Medicina Tradicional</h5>
          <div className="hidden md:flex gap-4 text-sm opacity-90">
            <a href="#" className="hover:text-emerald-200">Twitter</a>
            <a href="#" className="hover:text-emerald-200">Facebook</a>
            <a href="#" className="hover:text-emerald-200">Instagram</a>
            <a href="#" className="hover:text-emerald-200">LinkedIn</a>
          </div>
        </div>
      </section>

      {/* ===== Hero ===== */}
      <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 grid gap-6 lg:grid-cols-2 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Plantas medicinales y sus usos
            </h1>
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
            <p className="text-lg opacity-95">
              Las plantas medicinales han sido utilizadas desde tiempos ancestrales
              para aliviar dolencias y fortalecer la salud de forma natural.
            </p>
          </div>
        </div>
      </header>

      {/* ===== Breadcrumb ===== */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 text-sm text-gray-500">
          <Link to="/" className="hover:text-emerald-600">Inicio</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-700 font-medium">Plantas medicinales</span>
        </div>
      </nav>

      {/* ===== Content ===== */}
      <main className="flex-1 max-w-7xl mx-auto px-4 py-10">
        {items.length === 0 ? (
          <p className="text-center text-gray-500">No hay plantas medicinales para mostrar.</p>
        ) : (
          <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {items.map((huesero) => {
              const imageUrl = huesero.imageUrl
  ? `http://localhost/api${huesero.imageUrl}` 
  : "/placeholder.png";

              return (
                <div
                  key={huesero.id}
                  className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden flex flex-col"
                >
                  {/* Imagen */}
                  <img
                    src={imageUrl}
                    alt={huesero.nameci ?? huesero.name}
                    className="h-40 w-full object-cover"
                  />

                  {/* Contenido */}
                  <div className="p-4 flex flex-col flex-1">
                    <span className="text-xs text-gray-400 mb-1">
                      {huesero.created_at ?? ""}
                    </span>

                    <h3 className="font-semibold text-sm mb-2 line-clamp-2">
                      {huesero.nameci ?? huesero.name}
                    </h3>

                    <p className="text-xs text-gray-500 mb-4 line-clamp-2">
                      {huesero.topic}
                    </p>

                    {/* Botón ver detalles */}
                    <Link
                      to={`/hues/${huesero.id}`}
                      state={{ huesero }} // <-- Pasamos todo el objeto al detalle
                      className="mt-auto inline-block text-center rounded-lg bg-emerald-600 text-white text-sm py-2 hover:bg-emerald-700 transition"
                    >
                      Ver detalles
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ===== Pagination ===== */}
        {links && (
          <div className="flex justify-center mt-10">
            <ul className="flex gap-2">
              {links.map((lnk, i) => (
                <li key={i}>
                  {lnk.url ? (
                    <button
                      onClick={() => setSearchParams(new URL(lnk.url).searchParams)}
                      className="px-3 py-1 rounded border text-sm hover:bg-emerald-600 hover:text-white transition"
                      dangerouslySetInnerHTML={{ __html: lnk.label }}
                    />
                  ) : (
                    <span
                      className="px-3 py-1 text-gray-400"
                      dangerouslySetInnerHTML={{ __html: lnk.label }}
                    />
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>

      {/* ===== Footer ===== */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <h4 className="text-lg font-semibold text-white mb-3">Medicina Tradicional</h4>
          <p className="text-sm max-w-2xl">
            Conocimientos y prácticas basadas en la experiencia de culturas ancestrales para el cuidado natural de la salud.
          </p>
        </div>

        <div className="border-t border-gray-700 py-4 text-center text-xs">
          © {new Date().getFullYear()} Impact. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
