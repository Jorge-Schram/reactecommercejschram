import { useState } from 'react'

function Contacto() {
  const [form, setForm] = useState({ nombre: '', email: '', asunto: '', mensaje: '' })
  const [enviado, setEnviado] = useState(false)

  const manejarCambio = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const manejarEnvio = (e) => {
    e.preventDefault()
    console.log('Mensaje enviado:', form)
    setEnviado(true)
    setForm({ nombre: '', email: '', asunto: '', mensaje: '' })
  }

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Contacto</h1>
        <p className="text-muted lead">¿Tenés alguna pregunta? Escribinos y te respondemos a la brevedad.</p>
      </div>

      <div className="row g-5 justify-content-center">

        <div className="col-md-4">
          <div className="d-flex flex-column gap-4">
            <div className="d-flex gap-3 align-items-start">
              <span className="fs-3">📍</span>
              <div>
                <h6 className="fw-semibold mb-1">Dirección</h6>
                <p className="text-muted small mb-0">Av. Corrientes 1234, CABA, Argentina</p>
              </div>
            </div>
            <div className="d-flex gap-3 align-items-start">
              <span className="fs-3">📞</span>
              <div>
                <h6 className="fw-semibold mb-1">Teléfono</h6>
                <p className="text-muted small mb-0">+54 11 1234-5678</p>
              </div>
            </div>
            <div className="d-flex gap-3 align-items-start">
              <span className="fs-3">📧</span>
              <div>
                <h6 className="fw-semibold mb-1">Email</h6>
                <p className="text-muted small mb-0">info@mishop.com</p>
              </div>
            </div>
            <div className="d-flex gap-3 align-items-start">
              <span className="fs-3">🕐</span>
              <div>
                <h6 className="fw-semibold mb-1">Horario de atención</h6>
                <p className="text-muted small mb-0">Lun–Vie: 9:00 a 18:00 hs</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          {enviado && (
            <div className="alert alert-success alert-dismissible fade show" role="alert">
              ✅ ¡Mensaje enviado! Te responderemos a la brevedad.
              <button type="button" className="btn-close" onClick={() => setEnviado(false)} />
            </div>
          )}

          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <form onSubmit={manejarEnvio} noValidate>
                <div className="row g-3">
                  <div className="col-sm-6">
                    <label htmlFor="nombre" className="form-label fw-medium">Nombre</label>
                    <input
                      id="nombre"
                      type="text"
                      className="form-control"
                      placeholder="Tu nombre"
                      name="nombre"
                      value={form.nombre}
                      onChange={manejarCambio}
                      required
                    />
                  </div>
                  <div className="col-sm-6">
                    <label htmlFor="email" className="form-label fw-medium">Email</label>
                    <input
                      id="email"
                      type="email"
                      className="form-control"
                      placeholder="tu@email.com"
                      name="email"
                      value={form.email}
                      onChange={manejarCambio}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="asunto" className="form-label fw-medium">Asunto</label>
                    <input
                      id="asunto"
                      type="text"
                      className="form-control"
                      placeholder="¿En qué te podemos ayudar?"
                      name="asunto"
                      value={form.asunto}
                      onChange={manejarCambio}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="mensaje" className="form-label fw-medium">Mensaje</label>
                    <textarea
                      id="mensaje"
                      className="form-control"
                      rows={5}
                      placeholder="Escribí tu mensaje aquí..."
                      name="mensaje"
                      value={form.mensaje}
                      onChange={manejarCambio}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <div className="d-grid">
                      <button type="submit" className="btn btn-primary btn-lg">
                        Enviar mensaje
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Contacto
