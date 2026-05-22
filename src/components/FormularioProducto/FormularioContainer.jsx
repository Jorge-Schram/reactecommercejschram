import { useState } from 'react'
import { FormularioProducto } from './FormularioProducto'

export function FormularioContainer() {
  const [datosForm, setDatosForm] = useState({
    nombre: '',
    precio: '',
    stock: '',
    urlImagen: '',
  })
  const [enviado, setEnviado] = useState(false)

  const manejarCambio = (evento) => {
    const { name, value } = evento.target
    setDatosForm({ ...datosForm, [name]: value })
  }

  const manejarEnvio = (evento) => {
    evento.preventDefault()
    console.log('Enviando a la API:', datosForm)
    setEnviado(true)
    setTimeout(() => setEnviado(false), 3000)
  }

  return (
    <>
      {enviado && (
        <div className="alert alert-success alert-dismissible mx-4 mt-3" role="alert">
          ✅ Producto guardado correctamente.
        </div>
      )}
      <FormularioProducto
        datosForm={datosForm}
        manejarCambio={manejarCambio}
        manejarEnvio={manejarEnvio}
      />
    </>
  )
}
