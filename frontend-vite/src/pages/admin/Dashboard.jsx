import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_DASHBOARD = "http://localhost/api/admin/dashboard";
const API_USERS = "http://localhost/api/admin/users";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [selected, setSelected] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    const headers = {
      Authorization: `Bearer ${token}`
    };

    axios.get(API_DASHBOARD, { headers })
      .catch(() => navigate("/login"));

    axios.get(API_USERS, { headers })
      .then(res => setUsers(res.data))
      .catch(() => navigate("/login"));

  }, [navigate]);

  // 🔥 Seleccionar / deseleccionar tarjeta
  const toggleSelect = (id) => {
    setSelected(prev =>
      prev.includes(id)
        ? prev.filter(userId => userId !== id)
        : [...prev, id]
    );
  };

  // 🔥 Aceptar usuarios seleccionados
  const acceptSelected = async () => {
    const token = localStorage.getItem("token");

    const headers = {
      Authorization: `Bearer ${token}`
    };

    try {
      await Promise.all(
        selected.map(id =>
          axios.put(`http://localhost/api/admin/users/${id}/accept`, {}, { headers })
        )
      );

      setUsers(prev =>
        prev.map(user =>
          selected.includes(user.id)
            ? { ...user, status: "accepted" }
            : user
        )
      );

      setSelected([]);

    } catch (error) {
      console.log("Error al aceptar usuarios");
    }
  };

  // 🔥 NUEVO: Cerrar sesión
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUsers([]);
    setSelected([]);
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
        <h2>Panel de Administración 👑</h2>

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

      <div className="container" style={{ padding: "20px" }}>
        <h2>Usuarios 👥</h2>

        {selected.length > 0 && (
          <button
            onClick={acceptSelected}
            style={{
              marginBottom: "20px",
              padding: "10px 20px",
              backgroundColor: "green",
              color: "white",
              border: "none",
              cursor: "pointer"
            }}
          >
            Aceptar seleccionados ({selected.length})
          </button>
        )}

        <div className="cards">
          {users.length === 0 ? (
            <p>No hay usuarios registrados</p>
          ) : (
            users.map(user => (
              <div
                key={user.id}
                onClick={() => toggleSelect(user.id)}
                style={{
                  border: selected.includes(user.id)
                    ? "3px solid green"
                    : "1px solid gray",
                  padding: "15px",
                  marginBottom: "10px",
                  cursor: "pointer",
                  backgroundColor: selected.includes(user.id)
                    ? "#e6ffe6"
                    : "white"
                }}
              >
                <h3>ID: {user.id}</h3>
                <p>Rol: {user.role}</p>
                <p>Status: {user.status}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}





