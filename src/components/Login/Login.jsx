// src/componentes/Login/Login.jsx
import React, { useState } from "react";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const handleLogin = (e) => {
    e.preventDefault();
    const auth = getAuth();
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log("Usuario logueado:", user);
        setMensaje("¡Inicio de sesión exitoso!");
        setTimeout(() => navigate("/"), 1200);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.error("Error en el login:", errorCode, errorMessage);
        setError(errorMessage);
        setTimeout(() => setError(""), 4000);
      });
  };
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white py-3">
              <h5 className="mb-0 fw-semibold">🔒 Iniciar Sesión</h5>
            </div>
            <div className="card-body p-4">
              {mensaje && (
                <div className="alert alert-success" role="alert">
                  ✅ {mensaje}
                </div>
              )}
              {error && (
                <div className="alert alert-danger" role="alert">
                  ⚠️ {error}
                </div>
              )}
              <form onSubmit={handleLogin}>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-medium">
                    Correo electrónico
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="form-control"
                    placeholder="nombre@ejemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="password" className="form-label fw-medium">
                    Contraseña
                  </label>
                  <input
                    id="password"
                    type="password"
                    className="form-control"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="d-grid">
                  <button type="submit" className="btn btn-primary btn-lg">
                    Ingresar
                  </button>
                </div>
              </form>
              {/* En alguna parte del jsx */}
              <p>¿No tenés una cuenta? <Link to="/registro">Registrate aquí</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Login;
