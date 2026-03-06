import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-700 text-slate-100">

      {/* Glow decorativo */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-white/20 blur-[140px]" />
      </div>

      {/* Topbar */}
      <header className="relative z-10 flex items-center justify-between px-10 py-5 bg-white/5 backdrop-blur-xl border-b border-white/10 transition-all duration-700">
        <h2 className="text-lg font-medium tracking-wide text-white/90">
          Mi Espacio
        </h2>

        <div className="flex gap-3">
          <Link
            to="/login"
            className="rounded-lg px-4 py-2 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition duration-500"
          >
            Iniciar sesión
          </Link>

          <Link
            to="/register"
            className="rounded-lg bg-white/90 px-4 py-2 text-sm font-semibold text-emerald-900 hover:bg-white transition duration-500 shadow-sm"
          >
            Registrarse
          </Link>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6">
        <section
          className="
            w-full max-w-2xl rounded-3xl
            bg-white/5 backdrop-blur-2xl
            border border-white/10
            px-10 py-16 text-center
            shadow-2xl
            animate-[fadeInUp_1.4s_ease-out]
          "
        >
          <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent">
            Todo está en orden.
          </h1>

          <p className="mt-6 text-lg text-emerald-100/80 leading-relaxed">
            Respira un momento.  
            Aquí puedes avanzar a tu ritmo, sin prisa.
          </p>

          <div className="mt-10 space-y-2">
            <p className="text-xl font-medium text-emerald-300">
              Tailwind ya está vivo 🚀
            </p>
            <p className="text-lg font-medium text-emerald-200">
              Tailwind v4 funcionando ✅
            </p>
          </div>

          <div className="mt-12 flex justify-center gap-5">
            <Link
              to="/hueseros-front"
              className="
                relative rounded-xl
                bg-emerald-500/90 px-7 py-3
                font-semibold text-white
                shadow-lg
                transition-all duration-500
                hover:bg-emerald-400
                hover:shadow-emerald-400/40
                hover:-translate-y-0.5
              "
            >
              Hueseros
            </Link>

            <Link
              to="/herbolarios-front"
              className="
                relative rounded-xl
                bg-emerald-600/80 px-7 py-3
                font-semibold text-white
                shadow-lg
                transition-all duration-500
                hover:bg-emerald-500
                hover:shadow-emerald-500/40
                hover:-translate-y-0.5
              "
            >
              Herbolarios
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-sm text-emerald-200/60">
        © 2026 · Hecho con calma 🧘‍♂️
      </footer>

      {/* Animación personalizada */}
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
}
