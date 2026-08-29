import React from 'react'

import {BrowserRouter, Route, Routes} from 'react-router-dom'

import Navbar from './components/Navbar'
import CartProvider from "./context/CartContext";
import HomePage from './components/HomePage'
import Product from './components/Product'
import Collection from './components/Collection'
import AboutUs from './components/AboutUs'
import Cart from './components/Cart';
import NotFound from './components/NotFound';


const App = (elem) => {

  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/product' element={<Product/>}/>
          <Route path='/collections' element={<Collection/>}/>
          <Route path='/aboutus' element={<AboutUs/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='*' element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App


