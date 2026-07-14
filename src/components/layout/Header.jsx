import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CarritoContext';
import { useAuth } from '../../context/AuthContext';

function Header() {
  const { getCartQuantity } = useCart();
  const totalItems = getCartQuantity();
  const [navItems, setNavItems] = useState([])
  const [error, setError] = useState(null)
  const [cargando, setCargando] = useState(true)
  const { user, logout } = useAuth();

  useEffect(() => {
    fetch('/data/navbar.json')
      .then((res) => {
        if (!res.ok) throw new Error('No se pudo cargar el menú')
        return res.json()
      })
      .then((datos) => setNavItems(datos))
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false))
  }, [])

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/">
          🛒 MiShop
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMain"
          aria-controls="navbarMain"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMain">
          {cargando && (
            <span className="navbar-text ms-auto text-secondary small">Cargando menú...</span>
          )}
          {error && (
            <span className="navbar-text ms-auto text-danger small">{error}</span>
          )}
          {!cargando && !error && (
            <ul className="navbar-nav ms-auto gap-1">
              {navItems.map((item, index) => (
                <li key={index} className="nav-item">
                  <Link
                    className="nav-link"
                    to={item.url}
                  >
                    {item.text}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <ul className="navbar-nav ms-lg-3 align-items-lg-center gap-lg-2">{/* Lógica de renderizado condicional */}
            {user ? (
              <>{/* Mostrar Gestion SOLO si el usuario es admin */}
              {user.rol === 'admin' && (
              <>
              <li className="nav-item">
                <Link className="nav-link" to="/gestion">Gestion</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/cupones">Cupones</Link>
              </li>
              </>
              )}
              <li className="nav-item">
                <span className="navbar-text text-light small">¡Hola, {user.email}!</span>
              </li>
              <li className="nav-item">
                <button className="btn btn-outline-light btn-sm" onClick={logout}>
                  Cerrar Sesión
                </button>
              </li>
              </>
              ) : ''}
            </ul>

        </div>
      </div>
    </nav>
  )
}

export default Header
