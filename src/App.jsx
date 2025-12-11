
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


import './assets/styles/general.css'; 
import './assets/styles/index.css';   
import './assets/styles/styles.css';   

import Header from './components/Header';
import MainSidebar from './components/MainSidebar';
import SocialSidebar from './components/SocialSidebar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Lomos from './pages/Lomos';
import Hamburguesas from './pages/Hamburguesas';
import Empanadas from './pages/Empanadas';
import Fritas from './pages/Fritas';
import Bebidas from './pages/Bebidas';
import Ubicacion from './pages/Ubicacion';
import Contacto from './pages/Contacto';

function App() {
  return (
    <Router>
      <div id="index" className="bg-secondary app-wrapper"> 
        
        <Header /> 

        <div className="main-layout-container">
          
          <MainSidebar /> 
          <main>
            
            <Routes>
              
              <Route path="/" element={<Home />} /> 
              
              
              <Route path="/lomos.html" element={<Lomos />} />
              <Route path="/hamburguesas.html" element={<Hamburguesas />} />
              <Route path="/empanadas.html" element={<Empanadas />} />
              <Route path="/fritas.html" element={<Fritas />} />
              <Route path="/bebidas.html" element={<Bebidas />} />
              <Route path="/ubicacion.html" element={<Ubicacion />} />
              <Route path="/contacto.html" element={<Contacto />} />
              
              {/* error dios mio de la pagina */}
              <Route path="*" element={<h1>404 | Página No Encontrada</h1>} />
            </Routes>
            
            <SocialSidebar /> 
          </main>
        </div>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;