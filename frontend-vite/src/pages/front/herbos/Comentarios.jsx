import { useEffect, useState } from "react";

const API_COMENT = "http://localhost/api/interaction/comentario-herbo";

export default function Comentarios({ open, onClose, publicacionId }) {

  const [comentarios, setComentarios] = useState([]);
  const [nuevoComentario, setNuevoComentario] = useState({
    autor: "",
    contenido: ""
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open && publicacionId) {
      obtenerComentarios();
    }
  }, [open, publicacionId]);

  // 2. Después de los hooks, haz la validación condicional
  if (!open) return null;

  // 🔹 Obtener comentarios POR publicación
  const obtenerComentarios = async () => {
    try {
      const res = await fetch(`${API_COMENT}/publicacion/${publicacionId}`);

if (!res.ok) {
  throw new Error("Error al obtener comentarios");
}

const data = await res.json();

      setComentarios(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error al obtener comentarios:", error);
      setComentarios([]);
    }
  };

  // 🔹 Enviar comentario
  const enviarComentario = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (!publicacionId) {
  console.error("publicacionId no definido");
  return;
}

    try {
      await fetch(API_COMENT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          publicacionId: String(publicacionId),
          autor: nuevoComentario.autor,
          contenido: nuevoComentario.contenido
        })
      });

      setNuevoComentario({ autor: "", contenido: "" });
      obtenerComentarios();
    } catch (error) {
      console.error("Error al enviar comentario:", error);
    }

    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white w-full max-w-md mx-4 rounded-xl shadow-lg relative p-6">

        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-6 text-center">
          Comentarios
        </h2>

        {/* FORMULARIO */}
        <form onSubmit={enviarComentario} className="space-y-4 mb-8">
          <input
            type="text"
            placeholder="Tu nombre"
            className="w-full border rounded-lg p-3"
            value={nuevoComentario.autor}
            onChange={(e) =>
              setNuevoComentario({
                ...nuevoComentario,
                autor: e.target.value
              })
            }
            required
          />

          <textarea
            placeholder="Escribe tu comentario..."
            className="w-full border rounded-lg p-3 resize-none"
            rows="3"
            value={nuevoComentario.contenido}
            onChange={(e) =>
              setNuevoComentario({
                ...nuevoComentario,
                contenido: e.target.value
              })
            }
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg"
          >
            {loading ? "Enviando..." : "Publicar comentario"}
          </button>
        </form>

        {/* LISTA */}
        <div className="space-y-4 max-h-64 overflow-y-auto">
          {comentarios.length === 0 && (
            <p className="text-gray-500 text-center">
              No hay comentarios aún.
            </p>
          )}

          {Array.isArray(comentarios) &&
            comentarios.map((comentario) => (
              <div
                key={comentario.id}
                className="bg-gray-50 p-4 rounded-xl border"
              >
                <p className="font-semibold text-blue-600">
                  {comentario.autor}
                </p>
                <p className="text-gray-700 mt-1">
                  {comentario.contenido}
                </p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}