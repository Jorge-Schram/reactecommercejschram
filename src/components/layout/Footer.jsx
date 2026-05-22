import Directorio from '../equipo/Directorio'

function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-auto">
      <div className="container">
        <div className="row mb-4">
          <div className="col-md-4 mb-4 mb-md-0">
            <h5 className="fw-bold mb-3">🛒 MiShop</h5>
            <p className="text-secondary small">
              Tu tienda de tecnología online. Los mejores productos al mejor precio, con envío a todo el país.
            </p>
          </div>
          <div className="col-md-4 mb-4 mb-md-0">
            <h6 className="fw-semibold mb-3">Enlaces rápidos</h6>
            <ul className="list-unstyled small">
              <li><a href="/" className="text-secondary text-decoration-none">Inicio</a></li>
              <li><a href="/productos" className="text-secondary text-decoration-none">Productos</a></li>
              <li><a href="/add-product" className="text-secondary text-decoration-none">Agregar producto</a></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h6 className="fw-semibold mb-3">Contacto</h6>
            <p className="text-secondary small mb-1">📧 info@mishop.com</p>
            <p className="text-secondary small mb-1">📞 +54 11 1234-5678</p>
            <p className="text-secondary small">📍 Buenos Aires, Argentina</p>
          </div>
        </div>

        <hr className="border-secondary" />

        <h6 className="fw-semibold mb-3">Nuestro equipo</h6>
        <Directorio />

        <hr className="border-secondary mt-4" />
        <p className="text-center text-secondary small mb-0">© 2026 MiShop — Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer
