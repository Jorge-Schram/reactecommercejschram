// src/componentes/Registro/Registro.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
const Registro = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const auth = getAuth();
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null); // Reseteamos cualquier error previo
        try {
            // Intentamos crear el nuevo usuario en Firebase
            await createUserWithEmailAndPassword(auth, email, password);
            // Si la creación es exitosa, lo redirigimos al inicio
            // Firebase ya gestiona el estado de sesión automáticamente
            navigate('/');
        } catch (error) {
            // Aquí es donde manejamos el caso específico que nos interesa
            if (error.code === 'auth/email-already-in-use') {
                // Usamos window.confirm para hacer la pregunta al usuario
                const quiereLoguearse = window.confirm(
                    'Este correo electrónico ya está registrado. ¿Desea intentar iniciar sesión ? ');
                if (quiereLoguearse) {
                    // Si el usuario confirma, lo redirigimos a la página de login
                    navigate('/login');
                } else {
                    // Si el usuario cancela, lo redirigimos a la página de inicio
                    navigate('/');
                }
            } else {
                // Para cualquier otro error (contraseña débil, email inválido, etc.),
                // mostramos un mensaje genérico.
                setError('Ocurrió un error al registrar el usuario. Verifique los datos e intente nuevamente.');
                console.error("Error en el registro:", error.message);
            }
        }
    };
    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-4">
                    <div className="card shadow-sm border-0">
                        <div className="card-header bg-primary text-white py-3">
                            <h5 className="mb-0 fw-semibold">📝 Crear una nueva cuenta</h5>
                        </div>
                        <div className="card-body p-4">
                            {error && (
                                <div className="alert alert-danger" role="alert">
                                    {error}
                                </div>
                            )}
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label fw-medium">
                                        Correo electrónico
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        className="form-control"
                                        placeholder="nombre@ejemplo.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="mb-4">
                                    <label htmlFor="password" className="form-label fw-medium">
                                        Contraseña
                                    </label>
                                    <input
                                        id="password"
                                        type="password"
                                        className="form-control"
                                        placeholder="Mínimo 6 caracteres"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="d-grid">
                                    <button type="submit" className="btn btn-primary btn-lg">
                                        Registrarse
                                    </button>
                                </div>
                            </form>
                            <p className="mt-3 mb-0 text-center">
                                ¿Ya tenés una cuenta? <Link to="/login">Iniciá sesión aquí</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Registro;