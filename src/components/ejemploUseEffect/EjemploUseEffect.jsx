import { useState, useEffect } from 'react'

export function Contador() {
  const [contador, setContador] = useState(0)

  useEffect(() => {
    console.log('El contador cambió:', contador)
  }, [contador])

  return (
    <div className="card shadow-sm p-4 text-center" style={{ maxWidth: '300px', margin: '2rem auto' }}>
      <h5 className="fw-semibold mb-3">Ejemplo useEffect</h5>
      <p className="fs-4 fw-bold text-primary mb-3">{contador}</p>
      <div className="d-flex gap-2 justify-content-center">
        <button className="btn btn-outline-danger" onClick={() => setContador(contador - 1)}>− 1</button>
        <button className="btn btn-outline-success" onClick={() => setContador(contador + 1)}>+ 1</button>
      </div>
    </div>
  )
}
