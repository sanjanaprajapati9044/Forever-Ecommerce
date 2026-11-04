import React, { useState } from 'react'
import { Routes,Route } from 'react-router-dom'
import About from './pages/About'
import Cart from './pages/Cart'
import Collection from './pages/Collection'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Login from './pages/Login'
import Order from './pages/Order'
import PlaceOrder from './pages/PlaceOrder'
import Product from './pages/Product'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Searchbar from './components/Searchbar'
import {ToastContainer, toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Verify from './pages/Verify'

const App = () => {
  
  return (
    <div className='px-4 sm:px-[5px] md:px-[7vw] lb:px-[9vw]' >
      <ToastContainer />
      <Navbar />
      <Searchbar />
      <Routes>
        <Route path='/'element={<Home />} />
        <Route path='/collection' element={<Collection />}  />
        <Route path='/about' element={<About />}  />
        <Route path='/orders' element={<Order />}  />
        <Route path='/login' element={<Login />}  />
        <Route path='/product/:productId' element={<Product />}  />
        <Route path='/placeorder' element={<PlaceOrder />}  />
        <Route path='/cart' element={<Cart />}  />
        <Route path='/contact' element={<Contact />}  />
        <Route path='/placeorder' element={<PlaceOrder />}/>
        <Route path='/verify' element={<Verify />}/>
      </Routes>  
      <Footer />  
    </div>
   
  )
}

export default App