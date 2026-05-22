export function FormularioProducto({ datosForm, manejarCambio, manejarEnvio }) {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white py-3">
              <h5 className="mb-0 fw-semibold">➕ Agregar Nuevo Producto</h5>
            </div>
            <div className="card-body p-4">
              <form onSubmit={manejarEnvio}>
                <div className="mb-3">
                  <label htmlFor="nombre" className="form-label fw-medium">
                    Nombre del producto
                  </label>
                  <input
                    id="nombre"
                    type="text"
                    className="form-control"
                    placeholder="Ej: Teclado Mecánico"
                    name="nombre"
                    value={datosForm.nombre}
                    onChange={manejarCambio}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="precio" className="form-label fw-medium">
                    Precio ($)
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">$</span>
                    <input
                      id="precio"
                      type="number"
                      className="form-control"
                      placeholder="Ej: 95000"
                      name="precio"
                      value={datosForm.precio}
                      onChange={manejarCambio}
                      min="0"
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="stock" className="form-label fw-medium">
                    Stock disponible
                  </label>
                  <input
                    id="stock"
                    type="number"
                    className="form-control"
                    placeholder="Ej: 10"
                    name="stock"
                    value={datosForm.stock}
                    onChange={manejarCambio}
                    min="0"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="urlImagen" className="form-label fw-medium">
                    URL de la imagen
                  </label>
                  <input
                    id="urlImagen"
                    type="url"
                    className="form-control"
                    placeholder="https://ejemplo.com/imagen.jpg"
                    name="urlImagen"
                    value={datosForm.urlImagen}
                    onChange={manejarCambio}
                  />
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-primary btn-lg">
                    Guardar producto
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
