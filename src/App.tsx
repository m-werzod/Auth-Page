import { Routes, Route, Navigate } from 'react-router-dom'
import { Login, Register, Category, Products, Home } from './pages'
import {useContext} from 'react'
import {Context} from "./context/Context"
import NotFound from './pages/NotFound'

const App = () => {
  const {token} = useContext(Context)
return token ? ( 
   
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/category" element={<Category />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    
)  : (
<Routes>
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="*" element={<Navigate to="/login" replace />} />
</Routes>

)
}

export default App
