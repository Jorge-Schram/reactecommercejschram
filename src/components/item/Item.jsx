import { Link } from 'react-router-dom'

function Item({ id, nombre, imagen, precio, stock }) {
  const stockBadge = stock > 5
    ? { text: `Stock: ${stock}`, cls: 'bg-success' }
    : stock > 0
    ? { text: `Últimas ${stock} unidades`, cls: 'bg-warning text-dark' }
    : { text: 'Sin stock', cls: 'bg-danger' }

  return (
    <div className="col">
      <div className="card h-100 shadow-sm product-card">
        <Link to={`/producto/${id}`} className="text-decoration-none text-reset">
          <img src={imagen} className="card-img-top" alt={nombre} />
          <div className="card-body d-flex flex-column">
            <h5 className="card-title fw-semibold">{nombre}</h5>
            <p className="card-text text-primary fw-bold fs-5 mb-2">
              ${precio.toLocaleString('es-AR')}
            </p>
            <span className={`badge ${stockBadge.cls} mb-3 align-self-start`}>
              {stockBadge.text}
            </span>
            <span className="btn btn-primary mt-auto w-100">
              Ver detalle
            </span>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default Item
