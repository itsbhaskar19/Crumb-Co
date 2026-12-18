import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./components/Home"
import About from "./components/About"
import Contact from "./components/Contact"
import Products from "./components/Products"
import Error from "./components/Error"
import Footer from "./components/Footer"
import DisplayProducts from "./components/DisplayProducts"
import Cart from "./components/Cart"
import { useEffect, useState } from "react"
import {ErrorBoundary} from 'react-error-boundary'
import Fallback from "./components/Fallback"
function App() {
  
  const[cart,setCart] = useState(()=>{
    return JSON.parse(localStorage.getItem('cart')) || [];
  });

  useEffect(()=>{
    localStorage.setItem('cart',JSON.stringify(cart));
  },[cart])

  return (
    <>
    <BrowserRouter>
    <Navbar cart={cart} />
    <Routes>
      <Route path="/home" element={<Home/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/contact" element={<Contact/>}/>
          
          
      <Route path="/products" element={<Products/>} >
     
      <Route index element={<ErrorBoundary fallback={<Fallback/>} > <DisplayProducts cart={cart}  setCart={setCart} /> </ErrorBoundary> } />
      <Route path=":categoryname" element={ <ErrorBoundary> <DisplayProducts cart={cart}  setCart={setCart} /></ErrorBoundary>} />

      </Route>
    
      <Route path="*" element={<Error/>} />
      <Route path="/" element={<Home/>} />
      <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
    </Routes>
    <Footer/>
    </BrowserRouter>
     
    </>
  )
}

export default App
