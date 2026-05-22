import { FormularioContainer } from '../FormularioProducto/FormularioContainer'
import { useState, useEffect } from 'react';
import Item from '../item/Item';

function ItemListContainer() {
  const [productos, setProductos] = useState([])
  const [error, setError] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    fetch('/data/productos.json')
      .then((res) => {
        if (!res.ok) throw new Error('No se pudo cargar los productos')
        return res.json()
      })
      .then((datos) => setProductos(datos))
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false))
  }, [])

  if (cargando) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
          <p className="text-muted">Cargando productos...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger" role="alert">
          <strong>Error:</strong> {error}
        </div>
      </div>
    )
  }

  return (
    <div className="container py-5">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h2 className="fw-bold mb-0">Productos</h2>
        <span className="badge bg-secondary">{productos.length} artículos</span>
      </div>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
        {productos.map((producto) => (
          <Item key={producto.id} {...producto} />
        ))}
      </div>
      < FormularioContainer />
    </div>
  )
}

export default ItemListContainer
