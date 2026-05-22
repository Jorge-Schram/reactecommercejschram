import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

function ItemDetailContainer() {
  const { id } = useParams()
  const [producto, setProducto] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [contador, setContador] = useState(0)

  useEffect(() => {
    fetch('/data/productos.json')
      .then((res) => {
        if (!res.ok) throw new Error('No se pudo cargar el producto')
        return res.json()
      })
      .then((datos) => {
        const encontrado = datos.find((p) => String(p.id) === String(id))
        if (!encontrado) throw new Error('Producto no encontrado')
        setProducto(encontrado)
      })
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false))
  }, [id])

  useEffect(() => {
    console.log('El contador cambió:', contador)
  }, [contador])

  if (cargando) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
          <p className="text-muted">Cargando producto...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" role="alert">
          <strong>Error:</strong> {error}
        </div>
        <Link to="/productos" className="btn btn-outline-secondary">
          ← Volver a productos
        </Link>
      </div>
    )
  }

  const { nombre, imagen, precio, stock } = producto

  const stockBadge = stock > 5
    ? { text: `${stock} unidades disponibles`, cls: 'bg-success' }
    : stock > 0
    ? { text: `Últimas ${stock} unidades`, cls: 'bg-warning text-dark' }
    : { text: 'Sin stock', cls: 'bg-danger' }

  return (
    <div className="container py-5">
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Inicio</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/productos">Productos</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {nombre}
          </li>
        </ol>
      </nav>

      <div className="row g-5 align-items-start">
        <div className="col-md-6">
          <img
            src={imagen}
            alt={nombre}
            className="img-fluid rounded shadow"
            style={{ width: '100%', maxHeight: '420px', objectFit: 'cover' }}
          />
        </div>

        <div className="col-md-6">
          <h1 className="fw-bold mb-3">{nombre}</h1>

          <p className="fs-2 fw-bold text-primary mb-3">
            ${precio.toLocaleString('es-AR')}
          </p>

          <span className={`badge ${stockBadge.cls} fs-6 mb-4`}>
            {stockBadge.text}
          </span>

          <div className="d-flex gap-2 mb-4">
            <input
              name="stock_cant"
              type="number"
              className="form-control"
              value={contador}
              min={1}
              max={stock}
              style={{ maxWidth: '80px' }}
              disabled={stock === 0}
              onChange={(e) => setContador(Math.max(1, Number(e.target.value)))}
            />
            <button
              className="btn btn-primary flex-grow-1"
              onClick={() => setContador(contador + 1)}
              disabled={stock === 0}
            >
              Agregar al carrito + 1
            </button>
            <button
              className="btn btn-danger flex-grow-1"
              onClick={() => setContador(Math.max(0, contador - 1))}
              disabled={stock === 0}
            >
              Eliminar del carrito - 1
            </button>
          </div>

          <hr />

          <ul className="list-unstyled text-muted small">
            <li className="mb-1">✅ Envío gratis en compras mayores a $50.000</li>
            <li className="mb-1">🔒 Compra 100% segura</li>
            <li>↩️ 30 días de garantía</li>
          </ul>

          <Link to="/productos" className="btn btn-outline-secondary mt-3">
            ← Volver a productos
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ItemDetailContainer
