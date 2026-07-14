// src/componentes/Gestion/Gestion.jsx
import React, { useState, useEffect } from 'react';
import { db } from '../../firebase/config';
import { collection, getDocs, deleteDoc, addDoc, updateDoc, doc } from "firebase/firestore";
import { FormularioProducto } from '../FormularioProducto/FormularioProducto';
const Gestion = () => {
    const [productos, setProductos] = useState([]);
    const estadoInicialForm = {
        id: '',
        nombre: '',
        precio: '',
        stock: '',
        urlImagen: '',
        categoria: '',
        detalle: '',
        destacado: false,
    };

    const [datosForm, setDatosForm] = useState(estadoInicialForm);

    const [enviado, setEnviado] = useState(false);
    const [mensajeExito, setMensajeExito] = useState('');
    const [error, setError] = useState('');
    // const [imagenFile, setImagenFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const [productoAEditar, setProductoAEditar] = useState(null);

    const modoEdicion = productoAEditar !== null;

    const manejarEditar = (producto) => {
        setProductoAEditar(producto);
        setDatosForm({ ...producto, urlImagen: producto.imagen });
    };

    const manejarCambio = async (evento) => {
        const { name, value, type, checked } = evento.target
        setDatosForm({ ...datosForm, [name]: type === 'checkbox' ? checked : value })
    };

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

        // Apuntamos a la colección "productos" (si no existe, se crea)
        const productosCollection = collection(db, "productos");






        // Agregamos el nuevo documento a la colección
        const editando = productoAEditar !== null;
        if (editando) {
            const docRef = doc(
                db,
                "productos",
                productoAEditar._docId
            );
            await updateDoc(docRef, productoCompleto);
        } else {
            await addDoc(productosCollection, productoCompleto);
        }

        await cargarProductos();

        setProductoAEditar(null);
        setDatosForm({ id: '', nombre: '', precio: '', stock: '', urlImagen: '', categoria: '', detalle: '', destacado: false });
        setMensajeExito(editando ? 'Producto actualizado correctamente.' : 'Producto creado correctamente.');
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

    const cargarProductos = async () => {
        const productosRef = collection(db, "productos"); //Ajustar "productos" al nombre de tu colección
        const resp = await getDocs(productosRef);
        setProductos(
            resp.docs.map((doc) => ({ ...doc.data(), _docId: doc.id }))
        );
    };

    useEffect(() => {
        cargarProductos();
    }, []);

    const handleDelete = async (docId) => {
        const confirmacion = window.confirm("¿Está seguro de que desea eliminar este producto ? ");
        if (confirmacion) {
                const docRef = doc(db, "productos", docId);
                await deleteDoc(docRef);
                // Actualizamos el estado local para reflejar el cambio en la UI inmediatamente.
                    setProductos(productos.filter(prod => prod._docId !== docId));
                setMensajeExito('Producto eliminado.');
                setEnviado(true);
                setTimeout(() => setEnviado(false), 3000);
            }
    };

    return (
        <div>
            <h2>Gestión de Productos</h2>
            {enviado && (
                <div className="alert alert-success alert-dismissible" role="alert">
                    ✅ {mensajeExito}
                </div>
            )}
            {error && (
                <div className="alert alert-danger alert-dismissible" role="alert">
                    ⚠️ {error}
                </div>
            )}
            <hr />
            <FormularioProducto 
                datosForm={datosForm}
                manejarCambio={manejarCambio}
                manejarEnvio={manejarEnvio}
                loading = {loading}
                modoEdicion={modoEdicion}
            />
            <hr />
            <h3>Lista de Productos</h3>
            <ul className="list-group">
                {productos.map((prod) => (
                    <li key={prod._docId} className="list-group-item d-flex justify-content-between align-items-center">
                        <span>{prod.nombre} - ${prod.precio}</span>

                        <div>
                            <button
                                className="btn btn-outline-primary btn-sm"
                                onClick={() => manejarEditar(prod)}
                            >
                                Editar
                            </button>

                            <button
                                className="btn btn-outline-danger btn-sm ms-2"
                                onClick={() => handleDelete(prod._docId)}
                            >
                                Eliminar
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};
export default Gestion;