import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Pending() {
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
        <h2>Panel de Administración de Especialistas Hueseros👑</h2>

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

      <main className="home">
        <section className="home-content">
          <h1>Todo está en orden.</h1>

          <p>
            Respira un momento.  
            Aquí puedes avanzar a tu ritmo, sin prisa.
          </p>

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
    </>
  );
}