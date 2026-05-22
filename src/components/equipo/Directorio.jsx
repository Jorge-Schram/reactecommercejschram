import { useEffect, useState } from 'react'
import TarjetaContacto from './TarjetaContacto'

function Directorio() {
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

  if (cargando) return <p className="text-secondary small">Cargando equipo...</p>
  if (error) return <p className="text-danger small">{error}</p>

  return (
    <div className="row">
      {usuarios.map((user) => (
        <TarjetaContacto key={user.id} {...user} />
      ))}
    </div>
  )
}

export default Directorio
