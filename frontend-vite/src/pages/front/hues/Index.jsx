import { useEffect, useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost/api/visitante";

export default function Index() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [links, setLinks] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  useEffect(() => {
    axios
      .get(API_URL, { params: Object.fromEntries(searchParams) })
      .then((res) => {
        const data = res.data;
        setItems(Array.isArray(data) ? data : data.data ?? []);
        setLinks(data.links ?? null);
      })
      .catch(console.error);
  }, [searchParams]);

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

      {/* Content */}
      <main className="relative z-10 flex-1 max-w-7xl mx-auto px-6 py-14">
        {items.length === 0 ? (
          <p className="text-center text-emerald-100/60">
            No hay plantas medicinales para mostrar.
          </p>
        ) : (
          <div className="grid gap-8 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
  {items.map((huesero) => {
    const imageUrl = huesero.imageUrl
      ? `http://localhost${huesero.imageUrl}`
      : "/placeholder.png";

    return (
      <Link
        key={huesero.id}
        to={`/hueser/${huesero.id}`}
        state={{ huesero }}
        className="group"
      >
        <div
          className="
            h-full rounded-2xl overflow-hidden
            bg-white/5 backdrop-blur-xl
            border border-white/10
            shadow-lg
            transition-all duration-500
            hover:-translate-y-1 hover:shadow-emerald-400/30
            cursor-pointer
          "
        >
          <img
            src={imageUrl}
            alt={huesero.nameci ?? huesero.name}
            className="h-44 w-full object-cover transition duration-700 group-hover:scale-105"
          />

          <div className="p-4 flex flex-col h-full">
            <span className="text-xs text-emerald-100/50 mb-1">
              {huesero.created_at ?? ""}
            </span>

            <h3 className="font-semibold text-sm mb-2 text-white/90 line-clamp-2">
              {huesero.nameci ?? huesero.name}
            </h3>

            <p className="text-xs text-emerald-100/70 mb-4 line-clamp-2">
              {huesero.topic}
            </p>

            {/* Texto visual (ya no botón real) */}
            <span
              className="
                mt-auto inline-block text-center
                rounded-lg
                bg-emerald-400/90
                text-emerald-950
                text-sm font-semibold py-2
                transition-all duration-500
                group-hover:bg-emerald-300
              "
            >
              Ver detalles
            </span>
          </div>
        </div>
      </Link>
    );
  })}
</div>
        )}

        {/* Pagination */}
        {links && (
          <div className="flex justify-center mt-16">
            <ul className="flex gap-2">
              {links.map((lnk, i) => (
                <li key={i}>
                  {lnk.url ? (
                    <button
                      onClick={() =>
                        setSearchParams(new URL(lnk.url).searchParams)
                      }
                      className="px-4 py-2 rounded-lg border border-white/20 text-sm text-white/80 hover:bg-white/10 transition"
                      dangerouslySetInnerHTML={{ __html: lnk.label }}
                    />
                  ) : (
                    <span
                      className="px-4 py-2 text-white/30"
                      dangerouslySetInnerHTML={{ __html: lnk.label }}
                    />
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>

      {/* Animación */}
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(24px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </section>
  );
}