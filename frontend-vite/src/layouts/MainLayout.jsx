import { Link, Outlet, useNavigate } from "react-router-dom";

export default function MainLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 text-emerald-50 overflow-hidden">

      {/* Glow blanco calmado */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-white/15 blur-[180px] animate-pulse" />
      </div>

      {/* Topbar */}
      <header className="relative z-10 flex justify-between items-center px-10 py-5 bg-white/5 backdrop-blur-xl border-b border-white/10">
        <h5 className="font-medium tracking-wide text-white/90">
          Medicina Tradicional
        </h5>

        <button
          onClick={handleLogout}
          className="rounded-lg bg-white/90 px-4 py-2 text-sm font-semibold text-emerald-900 hover:bg-white transition duration-500 shadow-sm"
        >
          Cerrar sesión
        </button>
      </header>

      {/* Breadcrumb simple (opcional, luego lo hacemos dinámico) */}
      <nav className="relative z-10 bg-white/5 backdrop-blur border-t border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-3 text-sm text-emerald-100/70">
          <Link to="/" className="hover:text-white transition">Inicio</Link>
          <span className="mx-2">/</span> 
          <span className="text-white/90 font-medium"> Plantas medicinales </span>
        </div>
      </nav>

      {/* 🔥 AQUÍ SE RENDERIZA CADA VISTA */}
      <main className="relative z-10 flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-black/30 border-t border-white/10 text-emerald-100/70">
        <div className="max-w-7xl mx-auto px-6 py-10 flex justify-center">
          <div className="max-w-2xl text-center">
            <h4 className="text-lg font-semibold text-white mb-3">
              Medicina Tradicional
            </h4>

            <p className="text-sm leading-relaxed text-white/80">
              Sabiduría heredada de culturas ancestrales, enfocada en el equilibrio
              natural del cuerpo y la mente.
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 py-4 text-center text-xs">
          © {new Date().getFullYear()} · Hecho con calma 🧘‍♂️
        </div>
      </footer>
    </div>
  );
}