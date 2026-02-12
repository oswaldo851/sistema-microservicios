import { Link } from "react-router-dom";
import React from 'react';

import "./Home.css";

export default function Home() {
  return (
    <>
      {/* Topbar */}
      <header className="topbar">
        <h2 className="topbar-title">Mi Espacio</h2>

        <div className="topbar-actions">
  <Link to="/login" className="btn btn-login">Iniciar sesión</Link>
  <Link to="/register" className="btn btn-register">Registrarse</Link>
</div>
      </header>

      {/* Contenido principal */}
      <main className="home">
        <section className="home-content">
          <h1>Todo está en orden.</h1>

          <p>
            Respira un momento.  
            Aquí puedes avanzar a tu ritmo, sin prisa.
          </p>

          <h1 className="text-4xl font-extrabold text-blue-600">
            Tailwind ya está vivo 🚀
          </h1>
          <h1 className="text-4xl font-bold text-green-600">
            Tailwind v4 funcionando ✅
          </h1>

          <Link
            to="/citas"
            className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition"
          >
            Comenzar con calma
          </Link>
          <Link
            to="/herbolarias"
            className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition"
          >
            Plantas
          </Link>
          <Link
            to="/plantas"
            className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition"
          >
            Herbolaria
          </Link>
          <Link
            to="/hueseros"
            className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition"
          >
            HueserosEnfInd
          </Link>
          <Link
            to="/bones-create"
            className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition"
          >
            Hueseros
          </Link>
          <Link
            to="/hueseros-create"
            className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition"
          >
            HueserosCrea
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 · Hecho con calma 🧘‍♂️</p>
      </footer>
    </>
  );
}
