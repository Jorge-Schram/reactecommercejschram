import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import ItemListContainer from './components/itemListContainer/ItemListContainer'
import ItemDetailContainer from './components/itemDetail/ItemDetailContainer'
import { FormularioContainer } from './components/FormularioProducto/FormularioContainer'
import Home from './components/Home'
import Nosotros from './components/nosotros/Nosotros'
import Contacto from './components/contacto/Contacto'
import Carrito from './components/carrito/Carrito'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path='/' element={<Home />} />
        <Route path='productos' element={<ItemListContainer />} />
        <Route path='producto/:id' element={<ItemDetailContainer />} />
        <Route path='add-product' element={<FormularioContainer />} />
        <Route path='nosotros' element={<Nosotros />} />
        <Route path='contacto' element={<Contacto />} />
        <Route path='carrito' element={<Carrito />} />
      </Route>
    </Routes>
  )
}

export default App
