import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Pending() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  const handleLogout = async () => {
  try {

    const refreshToken = localStorage.getItem("refreshToken");
    const token = localStorage.getItem("token");

    await fetch("http://localhost/api/auth/logout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        refreshToken: refreshToken
      })
    });

  } catch (error) {
    console.error("Error logout", error);
  }

  localStorage.clear();
  navigate("/login");
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-green-800 to-teal-900 text-white">
      
      {/* 🔝 Header */}
      <header className="flex items-center justify-between px-8 py-5 backdrop-blur-md bg-white/10 border-b border-white/20">
        <h2 className="text-xl md:text-2xl font-semibold tracking-wide">
          Panel de Especialistas Herbolarios 🌿
        </h2>

        <button
          onClick={handleLogout}
          className="rounded-xl bg-red-500/90 px-5 py-2 text-sm font-medium hover:bg-red-600 transition shadow-lg"
        >
          Cerrar sesión
        </button>
      </header>

      {/* 🌱 Contenido */}
      <main className="flex items-center justify-center px-6 py-20">
        <section className="w-full max-w-3xl rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-10 text-center shadow-2xl">
          
          <h1 className="text-4xl font-bold mb-4">
            Todo está en equilibrio ✨
          </h1>

          <p className="text-white/80 max-w-xl mx-auto mb-10 leading-relaxed">
            Respira profundo.  
            Tu espacio está listo para que avances con calma, claridad y propósito.
          </p>

          {/* 🔗 Acciones */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <Link
              to="/plantas"
              className="group rounded-2xl bg-emerald-500/90 px-6 py-5 font-semibold hover:bg-emerald-600 transition shadow-xl"
            >
              🌱
              <div className="mt-2 group-hover:tracking-wide transition">
                HerbolariosEnfInd
              </div>
            </Link>

            <Link
              to="/citas"
              className="group rounded-2xl bg-teal-500/90 px-6 py-5 font-semibold hover:bg-teal-600 transition shadow-xl"
            >
              📅
              <div className="mt-2 group-hover:tracking-wide transition">
                Herbolarios
              </div>
            </Link>

            <Link
              to="/herbolarias"
              className="group rounded-2xl bg-lime-500/90 px-6 py-5 font-semibold hover:bg-lime-600 transition shadow-xl text-black"
            >
              🌿
              <div className="mt-2 group-hover:tracking-wide transition">
                HerbolariosCrea
              </div>
            </Link>
          </div>

        </section>
      </main>
    </div>
  );
}