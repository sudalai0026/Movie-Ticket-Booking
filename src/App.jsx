
import Login from "./pages/Login"
import Home from "./pages/Home"
import Details from "./pages/Details"
import Cart from "./pages/Cart"
import Footer from "./components/Footer"

import './App.css'
import { Routes, Route, useLocation } from "react-router-dom"
import { CartProvider } from "./context/cartcontext"

function App() {

  const location = useLocation()

  return (
    <>
      <CartProvider>

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/details/:_id" element={<Details />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>

        {location.pathname !== "/" && <Footer />}

      </CartProvider>
    </>
  )
}

export default App
