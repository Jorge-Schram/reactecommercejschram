function TarjetaContacto({ nombre, email, puesto, foto }) {
  return (
    <div className="col-6 col-md-3 mb-3">
      <div className="card bg-secondary bg-opacity-10 border-0 text-center h-100">
        <img
          src={foto}
          className="avatar-img rounded-top"
          alt={nombre}
        />
        <div className="card-body p-2">
          <h6 className="card-title text-white mb-1 small fw-semibold">{nombre}</h6>
          <p className="text-primary small mb-1">{puesto}</p>
          <small className="text-secondary">{email}</small>
        </div>
      </div>
    </div>
  )
}

export default TarjetaContacto
