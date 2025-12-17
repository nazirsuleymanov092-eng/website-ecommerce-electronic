
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import React, { useState, useEffect } from "react"
import Layout from './components/Layout/Layout'
import Home from './page/Home/Home'
import About from './page/About/About'
import Contact from './page/Contact/Contact'
import HelpCenter from './page/HelpCenter/HelpCenter'
import Search from './page/Search/Search'
import Register from './page/Register/Register'
import Favorite from './page/Favorite/Favorite'
import Shopping from './page/Shopping/Shopping'
import ProductList from './page/Product/Product'
import Detail from './page/Detail/Detail'

function App() {

  const [cart, setCart] = useState([]);

  // Məhsul əlavə etmə (əgər səbətdə varsa, miqdarı artırır)
  const addToCart = (product, quantity = 1) => {
    setCart(prev => {
      const idx = prev.findIndex(item => item.id === product.id);
      if (idx !== -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + quantity
        };
        return updated;
      }
      return [...prev, { ...product, quantity }];
    });
  };

  // Məhsulu səbətdən silmə
  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // Miqdarı dəyişmə
  const updateQuantity = (id, quantity) => {
    setCart(prev => prev.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
    ));
  };



  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout cart={cart} />}>
            <Route index element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/helpcenter' element={<HelpCenter />} />
            <Route path='/product' element={<ProductList />} />
            <Route path="/product/:id" element={<Detail addToCart={addToCart} />} />
            <Route path='/search' element={<Search addToCart={addToCart} />} />
            <Route path='/shopping' element={<Shopping cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} />} />
          </Route>
          {/* icon likn kecid */}

          <Route path='/register' element={<Register />} />
          <Route path='/favorite' element={<Favorite />} />

        </Routes>
      </BrowserRouter>






    </>
  )
}

export default App
