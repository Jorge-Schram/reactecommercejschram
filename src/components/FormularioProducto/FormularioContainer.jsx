import { useState } from 'react'
import { FormularioProducto } from './FormularioProducto'
import { getFirestore, collection, addDoc } from 'firebase/firestore';

export function FormularioContainer() {
  const [datosForm, setDatosForm] = useState({
    id: '',
    nombre: '',
    precio: '',
    stock: '',
    urlImagen: '',
    categoria: '',
    detalle: '',
    destacado: false,
  });

  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const manejarCambio = async (evento) => {
    const { name, value, type, checked } = evento.target
    setDatosForm({ ...datosForm, [name]: type === 'checkbox' ? checked : value })
  }

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setLoading(true);
    try {
      const productoCompleto = {
        id: Number(datosForm.id),
        nombre: datosForm.nombre,
        precio: Number(datosForm.precio),
        stock: Number(datosForm.stock),
        imagen: datosForm.urlImagen,
        categoria: datosForm.categoria,
        detalle: datosForm.detalle,
        destacado: datosForm.destacado,
      };
      // Obtenemos la instancia de la base de datos
      const db = getFirestore();
      // Apuntamos a la colección "productos" (si no existe, se crea)
      const productosCollection = collection(db, "productos");
      // Agregamos el nuevo documento a la colección
      await addDoc(productosCollection, productoCompleto);

      setDatosForm({ id: '', nombre: '', precio: '', stock: '', urlImagen: '', categoria: '', detalle: '', destacado: false });
      setEnviado(true);
      setTimeout(() => setEnviado(false), 3000);
    } catch (error) {
      console.error("Error en el proceso de envío:", error);
      setError("Hubo un error al guardar el producto. Por favor, intentá de nuevo.");
      setTimeout(() => setError(''), 4000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {enviado && (
        <div className="alert alert-success alert-dismissible mx-4 mt-3" role="alert">
          ✅ Producto guardado correctamente.
        </div>
      )}
      {error && (
        <div className="alert alert-danger alert-dismissible mx-4 mt-3" role="alert">
          ⚠️ {error}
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
