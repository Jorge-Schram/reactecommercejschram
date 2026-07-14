export function FormularioProducto({ datosForm, manejarCambio, manejarEnvio, loading, modoEdicion }) {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white py-3">
              <h5 className="mb-0 fw-semibold">
                  {modoEdicion
                      ? "Editar Producto"
                      : "Agregar Nuevo Producto"}
              </h5>
            </div>
            <div className="card-body p-4">
              <form onSubmit={manejarEnvio}>
                <div className="mb-3">
                  <label htmlFor="id" className="form-label fw-medium">
                    ID del producto
                  </label>
                  <input
                    id="id"
                    type="number"
                    className="form-control"
                    placeholder="Ej: 6"
                    name="id"
                    value={datosForm.id}
                    onChange={manejarCambio}
                    min="0"
                    required
                  />
                </div>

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

                <div className="mb-3">
                  <label htmlFor="urlImagen" className="form-label fw-medium">
                    URL de la imagen
                  </label>
                  <input
                    id="urlImagen"
                    type="text"
                    className="form-control"
                    placeholder="https://ejemplo.com/imagen.jpg o /images/producto.jpg"
                    name="urlImagen"
                    value={datosForm.urlImagen}
                    onChange={manejarCambio}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="categoria" className="form-label fw-medium">
                    Categoría
                  </label>
                  <input
                    id="categoria"
                    type="text"
                    className="form-control"
                    placeholder="Ej: hogar"
                    name="categoria"
                    value={datosForm.categoria}
                    onChange={manejarCambio}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="detalle" className="form-label fw-medium">
                    Detalle
                  </label>
                  <textarea
                    id="detalle"
                    className="form-control"
                    placeholder="Descripción breve del producto"
                    name="detalle"
                    value={datosForm.detalle}
                    onChange={manejarCambio}
                    rows={3}
                  />
                </div>

                <div className="mb-4 form-check">
                  <input
                    id="destacado"
                    type="checkbox"
                    className="form-check-input"
                    name="destacado"
                    checked={datosForm.destacado}
                    onChange={manejarCambio}
                  />
                  <label htmlFor="destacado" className="form-check-label fw-medium">
                    Producto destacado
                  </label>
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
