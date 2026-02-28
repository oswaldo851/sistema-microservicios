import { useEffect, useState } from "react";
import { useParams, Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import ComentarioModal from "@/components/Comentarios";

const API_URL = "http://localhost/api/visitante";
const API_RAITING = "http://localhost/api/interaction/raiting";

export default function HuesDetail() {

  //MUESTRA LOS DETALLES DEL REGISTRO
  const navigate = useNavigate();
  const { id } = useParams(); // 🔥 OBLIGATORIO
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const [huesero, setHuesero] = useState(location.state?.huesero || null);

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
  //FIN DETALLES DEL REGISTRO
  //INICIO DEL COMENTARIO Y RAITING
  const [calificaciones, setCalificaciones] = useState([]);
    const [nuevaCalificacion, setNuevaCalificacion] = useState({
      autor: "",
      rating: ""
    });
    const [rating, setRating] = useState(0)
const [hover, setHover] = useState(0)
const [showFireworks, setShowFireworks] = useState(false)
const [loading, setLoading] = useState(false);
  
    useEffect(() => {
  if (id) {
    obtenerCalificaciones();
  }
}, [id]);
  
    // 🔹 Obtener calificaciones POR publicación
    const obtenerCalificaciones = async () => {
  try {
    const res = await fetch(`${API_RAITING}/publicacion/${id}`);

    if (!res.ok) {
      throw new Error("Error al obtener calificaciones");
    }

    const data = await res.json();
    setCalificaciones(Array.isArray(data) ? data : []);
  } catch (error) {
    console.error("Error al obtener calificaciones:", error);
    setCalificaciones([]);
  }
};
  
    // 🔹 Enviar calificacion
    const enviarCalificacion = async (e) => {
      e.preventDefault();
      setLoading(true);

      // Validar que haya calificación
  if (rating === 0) {
    alert("Debes seleccionar una calificación");
    setLoading(false);
    return;
  }
      if (!id) {
    console.error("id no definido");
    return;
  }
  
      try {
        const res = await fetch(API_RAITING, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    publicacionId: String(id),
    autor: nuevaCalificacion.autor,
    rating: rating
  })
})

if (!res.ok) {
  const err = await res.json()
  alert(err.error || "No se pudo enviar la calificación")
  setLoading(false)
  return
}
  
        setNuevaCalificacion({ autor: "", rating: "" });
        obtenerCalificaciones();
      } catch (error) {
        console.error("Error al enviar calificacion:", error);
      }
  
      setLoading(false);
    };
  //FIN DEL COMENTARIO Y RAITING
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
        to="/hueseros-front"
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

            {/* LISTA */}
        <div className="space-y-4 max-h-64 overflow-y-auto">
          {calificaciones.length === 0 && (
            <p className="text-gray-500 text-center">
              No hay calificaciones aún.
            </p>
          )}

          {Array.isArray(calificaciones) &&
            calificaciones.map((calificacion) => (
              <div
                key={calificacion.id}
                className="bg-gray-50 p-4 rounded-xl border"
              >
                <p className="font-semibold text-blue-600">
                  {calificacion.autor}
                </p>
                <p className="text-gray-700 mt-1">
                  {calificacion.rating}
                </p>
              </div>
            ))}
        </div>

            <h2 className="text-2xl font-bold mb-6 text-center">
  ¿Quieres calificar este registro?
</h2>

<form onSubmit={enviarCalificacion} className="space-y-6 mb-8">

  {/* AUTOR */}
  <input
    type="text"
    placeholder="Tu nombre"
    className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
    value={nuevaCalificacion.autor}
    onChange={(e) =>
      setNuevaCalificacion({
        ...nuevaCalificacion,
        autor: e.target.value
      })
    }
    required
  />

  {/* ESTRELLAS */}
  <div className="flex justify-center gap-1 relative">
    {[...Array(10)].map((_, index) => {
      const starValue = index + 1
      return (
        <button
          type="button"
          key={starValue}
          onClick={() => {
            setRating(starValue)
            setNuevaCalificacion({
              ...nuevaCalificacion,
              rating: starValue
            })
            setShowFireworks(true)
            setTimeout(() => setShowFireworks(false), 900)
          }}
          onMouseEnter={() => setHover(starValue)}
          onMouseLeave={() => setHover(0)}
          className="transition-transform hover:scale-125"
        >
          <svg
            className={`w-8 h-8 ${
              starValue <= (hover || rating)
                ? "text-yellow-400"
                : "text-gray-300"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.974c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.176 0l-3.385 2.46c-.784.57-1.838-.196-1.539-1.118l1.287-3.974a1 1 0 00-.364-1.118L2.049 9.401c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.974z" />
          </svg>
        </button>
      )
    })}
  </div>

  <p className="text-center text-gray-600">
    Calificación: <span className="font-bold">{rating || 0}/10</span>
  </p>

  {/* BOTÓN */}
  <button
    type="submit"
    disabled={loading}
    className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 rounded-lg transition"
  >
    {loading ? "Enviando..." : "Enviar calificación"}
  </button>
</form>
{showFireworks && (
  <div className="fixed inset-0 pointer-events-none flex items-center justify-center">
    <div className="firework"></div>
    <div className="firework delay-200"></div>
    <div className="firework delay-400"></div>
  </div>
)}

            <button
        onClick={() => setOpen(true)}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Ver comentarios
      </button>

      <ComentarioModal
        open={open}
        onClose={() => setOpen(false)}
        publicacionId={id}
      />
          </div>
        </div>
      </div>
    </div>
    </>
  );
}