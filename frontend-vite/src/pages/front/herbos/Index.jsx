import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost/api/front/herbos";
const STORAGE_URL = "http://localhost/storage/";

export default function Index() {
  const [items, setItems] = useState([]); // ✅ ESTO FALTABA

  useEffect(() => {
    axios
      .get(API_URL)
      .then((res) => {
        setItems(res.data.herbolarios.data || []);
      })
      .catch((err) => {
        console.error("Error al cargar herbolarios:", err);
      });
  }, []);

  return (
  <section className="max-w-7xl mx-auto px-6 py-14 animate-[fadeInUp_1s_ease-out]">

    {/* Hero */}
      <section className="relative z-10 mx-auto px-6 py-24 flex justify-center animate-[fadeInUp_1.2s_ease-out]">
  <div className="max-w-3xl text-center">
    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent mb-6">
      Plantas medicinales y sus usos
    </h1>

    <p className="text-lg text-emerald-100/80 leading-relaxed">
      Conocimiento ancestral que acompaña al cuerpo y a la mente,  
      respetando los tiempos naturales del bienestar.
    </p>
  </div>
</section>

    {/* ===== Content ===== */}
    <main className="flex-1 max-w-7xl mx-auto px-4 py-10">
      {items.length === 0 && (
        <p className="text-center text-gray-500">
          No hay plantas medicinales para mostrar.
        </p>
      )}

      {items.length > 0 && (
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
                <Link
                  to={`/herbolas/${herbolario.id}`}
                  className="text-emerald-600 hover:underline text-sm font-medium"
                >
                  Ver detalles
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  </section>
);
}
