import { useEffect, useState } from 'react'
import TarjetaContacto from '../equipo/TarjetaContacto'

function Nosotros() {
  const [usuarios, setUsuarios] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/data/nosotros.json')
      .then((res) => {
        if (!res.ok) throw new Error('Error al cargar el equipo')
        return res.json()
      })
      .then((data) => setUsuarios(data))
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false))
  }, [])

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Nuestro equipo</h1>
        <p className="text-muted lead">Las personas detrás de MiShop</p>
      </div>

      {cargando && (
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      )}

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      {!cargando && !error && (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-4">
          {usuarios.map((user) => (
            <TarjetaContactoClaro key={user.id} {...user} />
          ))}
        </div>
      )}
    </div>
  )
}

function TarjetaContactoClaro({ nombre, email, puesto, foto }) {
  return (
    <div className="col">
      <div className="card h-100 shadow-sm text-center border-0">
        <img
          src={foto}
          alt={nombre}
          className="card-img-top"
          style={{ height: '220px', objectFit: 'cover' }}
        />
        <div className="card-body">
          <h5 className="card-title fw-semibold mb-1">{nombre}</h5>
          <p className="text-primary small mb-1">{puesto}</p>
          <small className="text-muted">{email}</small>
        </div>
      </div>
    </div>
  )
}

export default Nosotros
