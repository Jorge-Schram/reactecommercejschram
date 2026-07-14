import {useState, useEffect} from "react";
import { db } from '../../firebase/config';
import { addDoc, collection, deleteDoc, getDocs, doc } from "firebase/firestore";

const GestionCupones = () => {

    const [codigo, setCodigo] = useState("");
    const [descuento, setDescuento] = useState("");
    const [cupones, setCupones] = useState([]);
    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');

    const mostrarError = (texto) => {
        setError(texto);
        setTimeout(() => setError(''), 4000);
    };

    // Cargar cupones
    const obtenerCupones = async () => {
        try {
            const respuesta = await getDocs(collection(db, "cupones"));
            const lista = respuesta.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }));
            setCupones(lista);
        } catch (error) {
            console.error("Error al obtener los cupones:", error);
            mostrarError("Ocurrió un error al cargar los cupones.");
        }
    };

    useEffect(() => {
        obtenerCupones();
    }, []);

    // Crear cupón
    const crearCupon = async (e) => {
		    e.preventDefault();
		
		    if (!codigo || !descuento) {
		        mostrarError("Complete todos los campos");
		        return;
		    }
		    const porcentaje = Number(descuento);
				if (porcentaje < 1 || porcentaje > 100) {
				    mostrarError("El descuento debe estar entre 1 y 100.");
				    return;
				}
		    try {
		        await addDoc(collection(db, "cupones"), {
		            codigo,
		            descuento: Number(descuento),
		        });
                setMensaje("Cupón creado");
                setTimeout(() => setMensaje(''), 3000);
		        setCodigo("");
		        setDescuento("");
		        await obtenerCupones();
		    } catch (error) {
		        console.error(error);
		        mostrarError("Error al crear el cupón.");
		    }
		};

    // Eliminar cupón
    const eliminarCupon = async (id) => {
		    try {
		        await deleteDoc(doc(db, "cupones", id));
                setMensaje("Cupón eliminado");
                setTimeout(() => setMensaje(''), 3000);
		        await obtenerCupones();
		    } catch (error) {
		        console.error(error);
		        mostrarError("Error al eliminar el cupón.");
		    }
		};

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-8 col-lg-6">
                    <div className="card shadow-sm border-0">
                        <div className="card-header bg-primary text-white py-3">
                            <h5 className="mb-0 fw-semibold">🏷️ Administración de Cupones</h5>
                        </div>
                        <div className="card-body p-4">
                            {mensaje && (
                                <div className="alert alert-success" role="alert">
                                    ✅ {mensaje}
                                </div>
                            )}
                            {error && (
                                <div className="alert alert-danger" role="alert">
                                    ⚠️ {error}
                                </div>
                            )}
                            <form onSubmit={crearCupon} className="row g-2 align-items-end mb-4">
                                <div className="col-sm-5">
                                    <label htmlFor="codigo" className="form-label fw-medium">
                                        Código
                                    </label>
                                    <input
                                        id="codigo"
                                        type="text"
                                        className="form-control"
                                        placeholder="Ej: VERANO25"
                                        required
                                        value={codigo}
                                        onChange={(e) => setCodigo(e.target.value)}
                                    />
                                </div>
                                <div className="col-sm-4">
                                    <label htmlFor="descuento" className="form-label fw-medium">
                                        Descuento (%)
                                    </label>
                                    <input
                                        id="descuento"
                                        type="number"
                                        className="form-control"
                                        placeholder="Ej: 25"
                                        min="1"
                                        max="100"
                                        required
                                        value={descuento}
                                        onChange={(e) => setDescuento(e.target.value)}
                                    />
                                </div>
                                <div className="col-sm-3 d-grid">
                                    <button type="submit" className="btn btn-primary">
                                        Crear Cupón
                                    </button>
                                </div>
                            </form>

                            <h6 className="fw-bold mb-3">Listado de Cupones</h6>
                            {cupones.length === 0 ? (
                                <p className="text-muted mb-0">Todavía no hay cupones cargados.</p>
                            ) : (
                                <ul className="list-group">
                                    {cupones.map((cupon) => (
                                        <li
                                            key={cupon.id}
                                            className="list-group-item d-flex justify-content-between align-items-center"
                                        >
                                            <span>
                                                <strong>{cupon.codigo}</strong> — {cupon.descuento}% de descuento
                                            </span>
                                            <button
                                                className="btn btn-outline-danger btn-sm"
                                                onClick={() => eliminarCupon(cupon.id)}
                                            >
                                                Eliminar
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GestionCupones;