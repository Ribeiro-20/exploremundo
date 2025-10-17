import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Contactos from './pages/Contactos'
import Destinos from './pages/Destinos'

export default function App() {
  return (
    <BrowserRouter>
      <NavBar />

      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contatos" element={<Contactos />} />
          <Route path="/destinos" element={<Destinos />} />
          <Route path="*" element={
            <div className="flex flex-col items-center justify-center min-h-[50vh]">
              <h1 className="text-4xl font-bold mb-4">404</h1>
              <p className="text-xl mb-4">Página não encontrada</p>
              <a href="/" className="text-blue-600 hover:underline">Voltar para Home</a>
            </div>
          } />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  )
}
