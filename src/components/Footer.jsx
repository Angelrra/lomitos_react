// src/components/Footer.jsx

import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer>
      <div className="footer-wrapper">
        
        {/* Columna 1: Dirección */}
        <ul>
          <li>Direccion</li>
          <li>San Martín 1223</li>
          <li>Ciudad Mendoza</li>
        </ul>

        {/* Columna 2: Teléfono */}
        <ul>
          <li>Telefono</li>
          <li>+549261-611s1111</li>
        </ul>

        {/* Columna 3 y 4: Enlaces a Páginas */}
        <div className="menu-container4">
          <h6 className="footer-paginas">Páginas</h6>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/lomos.html">Lomos</Link></li>
            <li><Link to="/hamburguesas.html">Hamburguesas</Link></li>
          </ul>
          <ul>
            <li><Link to="/empanadas.html">Empanadas</Link></li>
            <li><Link to="/fritas.html">Papas Fritas</Link></li>
            <li><Link to="/bebidas.html">Bebidas</Link></li>
          </ul>
        </div>

        {/* Columna 5: Redes Sociales (Enlaces externos) */}
        <ul className="footer-social">
          {/* target="_blank" requiere rel="noopener noreferrer" por seguridad */}
          <li><a target="_blank" href="http://www.facebook.com" rel="noopener noreferrer"><i className="fa-brands fa-facebook-f"></i></a></li>
          <li><a target="_blank" href="http://www.instagram.com" rel="noopener noreferrer"><i className="fa-brands fa-square-instagram"></i></a></li>
          <li><a target="_blank" href="http://www.youtube.com" rel="noopener noreferrer"><i className="fa-brands fa-youtube"></i></a></li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;