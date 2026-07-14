import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CarritoContext'

function Carrito() {
  const { cart, clearCart, getCartTotal } = useCart()
  const navigate = useNavigate()
  const [mensaje, setMensaje] = useState('')

  const handleFinalizarCompra = () => {
    setMensaje('¡Gracias por tu compra!')
    clearCart()
    setTimeout(() => navigate('/'), 1500)
  }

  if (cart.length === 0) {
    return (
      <div className="container py-5 text-center">
        {mensaje && (
          <div className="alert alert-success" role="alert">
            ✅ {mensaje}
          </div>
        )}
        <div className="py-5">
          <div className="fs-1 mb-3">🛒</div>
          <h2 className="fw-bold mb-2">Tu carrito está vacío</h2>
          <p className="text-muted mb-4">Agregá productos desde el catálogo para verlos acá.</p>
          <Link to="/productos" className="btn btn-primary btn-lg px-5">
            Ver productos
          </Link>
        </div>
      </div>
    )
  }

  const total = getCartTotal()

  return (
    <div className="container py-5">
      <h1 className="fw-bold mb-4">Tu carrito</h1>

      <div className="row g-4 align-items-start">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-0">
              <table className="table table-hover mb-0 align-middle">
                <thead className="table-light">
                  <tr>
                    <th className="ps-4">Producto</th>
                    <th className="text-center">Cantidad</th>
                    <th className="text-end">Precio unit.</th>
                    <th className="text-end pe-4">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id}>
                      <td className="ps-4">
                        <div className="d-flex align-items-center gap-3">
                          <img src={item.imagen} alt={item.nombre} width={60} height={60} style={{ objectFit: 'cover', borderRadius: '6px' }} />
                          <span className="fw-medium">{item.nombre}</span>
                        </div>
                      </td>
                      <td className="text-center">{item.quantity}</td>
                      <td className="text-end">${item.precio.toLocaleString('es-AR')}</td>
                      <td className="text-end pe-4 fw-semibold">
                        ${(item.precio * item.quantity).toLocaleString('es-AR')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="d-flex justify-content-between mt-3">
            <Link to="/productos" className="btn btn-outline-secondary">
              ← Seguir comprando
            </Link>
            <button className="btn btn-outline-danger" onClick={clearCart}>
              Vaciar carrito
            </button>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Resumen del pedido</h5>
              <div className="d-flex justify-content-between mb-2 text-muted">
                <span>Subtotal</span>
                <span>${total.toLocaleString('es-AR')}</span>
              </div>
              <div className="d-flex justify-content-between mb-2 text-muted">
                <span>Envío</span>
                <span className="text-success">Gratis</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
                <span>Total</span>
                <span className="text-primary">${total.toLocaleString('es-AR')}</span>
              </div>
              <div className="d-grid">
                <button className="btn btn-primary btn-lg" onClick={handleFinalizarCompra}>Finalizar compra</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Carrito
