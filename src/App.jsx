import { useState } from 'react'
import Header from './Components/Header'
import './App.css'
import HomePages from './Pages/HomePages'
import { Router,Routes,Route } from 'react-router-dom'
import CartPage from './Pages/CartPage'


function App() {

  return (
    <>
      <Header/>
      <Routes>
       <Route path="/" element={ <HomePages/>}/>
       <Route path="/cart" element={<CartPage/>}/>
      </Routes>

    </>
  )
}

export default App
