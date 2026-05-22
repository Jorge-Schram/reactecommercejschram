import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      <section className="hero-section d-flex align-items-center text-white">
        <div className="container text-center py-5">
          <h1 className="display-4 fw-bold mb-3">Bienvenidos a MiShop</h1>
          <p className="lead mb-4">
            Encontrá los mejores productos de tecnología al mejor precio.
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link to="/productos" className="btn btn-light btn-lg px-4">
              Ver productos
            </Link>
            <Link to="/add-product" className="btn btn-outline-light btn-lg px-4">
              Agregar producto
            </Link>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <h2 className="text-center fw-bold mb-4">¿Por qué elegirnos?</h2>
        <div className="row g-4 text-center">
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm p-3">
              <div className="card-body">
                <div className="fs-1 mb-3">🚚</div>
                <h5 className="card-title fw-semibold">Envío gratis</h5>
                <p className="card-text text-muted">En compras superiores a $50.000. A todo el país.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm p-3">
              <div className="card-body">
                <div className="fs-1 mb-3">🔒</div>
                <h5 className="card-title fw-semibold">Compra segura</h5>
                <p className="card-text text-muted">Tus datos están protegidos con cifrado SSL.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm p-3">
              <div className="card-body">
                <div className="fs-1 mb-3">↩️</div>
                <h5 className="card-title fw-semibold">30 días de garantía</h5>
                <p className="card-text text-muted">Devoluciones sin costo dentro de los 30 días.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
