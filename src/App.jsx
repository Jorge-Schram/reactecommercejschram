import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import ItemListContainer from './components/itemListContainer/ItemListContainer'
import ItemDetailContainer from './components/itemDetail/ItemDetailContainer'
import Home from './components/Home'
import Nosotros from './components/nosotros/Nosotros'
import Contacto from './components/contacto/Contacto'
import Carrito from './components/carrito/Carrito'
import Gestion from './components/GestionProductos/GestionProductos'
import Login from './components/Login/Login'
import Registro from './components/Registro/Registro'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'
import GestionCupones from './components/GestionCupones/GestionCupones'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path='/' element={<Home />} />
        <Route path='productos' element={<ItemListContainer />} />
        <Route path='producto/:id' element={<ItemDetailContainer />} />
        <Route path='nosotros' element={<Nosotros />} />
        <Route path='contacto' element={<Contacto />} />
        <Route path='carrito' element={<Carrito />} />
        <Route path='login' element={<Login />} />
        <Route path="registro" element={<Registro />} />
        <Route 
          path="cupones" 
          element={
          <ProtectedRoute rolesPermitidos={['admin']}>
            <GestionCupones />
          </ProtectedRoute>  
            } 
            />
        <Route
          path="gestion"
          element={
          <ProtectedRoute rolesPermitidos={['admin']}>
            <Gestion />
          </ProtectedRoute>
          }
          />
        </Route>
    </Routes>
  )
}

export default App
