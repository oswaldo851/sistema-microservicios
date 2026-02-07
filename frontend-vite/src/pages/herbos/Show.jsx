import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8080/api/herbolarios";
const STORAGE_URL = "http://localhost:8080/storage/";

export default function HerboDetail() {
  const { id } = useParams(); // toma el id de la URL
  const [herbolario, setHerbolario] = useState(null);

  useEffect(() => {
    axios
      .get(`${API_URL}/${id}`)
      .then((res) => {
        // accedemos al objeto dentro de 'herbolario'
        setHerbolario(res.data.herbolario);
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (!herbolario) return <p>Cargando...</p>;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 px-4 py-10 max-w-4xl mx-auto">
      <Link
        to="/"
        className="inline-block mb-6 text-emerald-600 hover:underline"
      >
        ← Volver
      </Link>

      <div className="bg-white rounded-2xl shadow p-6 flex flex-col md:flex-row gap-6">
        <img
          src={herbolario.image ? `${STORAGE_URL}${herbolario.image}` : "/placeholder.png"}
          alt={herbolario.Name}
          className="h-64 w-full md:w-1/2 object-cover rounded-xl"
        />

        <div className="flex-1">
          <h2 className="text-2xl font-bold text-emerald-700 mb-2">{herbolario.Name}</h2>
          <p className="text-sm italic text-gray-500 mb-4">{herbolario.Name_ci}</p>
          <p className="text-gray-700">{herbolario.Topic}</p>
          {/* Aquí puedes agregar más campos si tu API los tiene */}
        </div>
      </div>
    </div>
  );
}
