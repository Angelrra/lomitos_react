// src/components/Header.jsx

import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header>
      <nav> 
        <ul className="menu">
          <li>
            {/* Clase del logo/título */}
            <p1 className="great-vibes-regular">Lomitos</p1>
          </li>
        </ul>
      </nav>

      {/* Sección de Promociones y Contacto */}
      <div className="hero-section">
        <ul>
          <li>Promociones</li>
          {/* Usamos Link para la navegación interna */}
          <li style={{color: 'white', textDecoration: 'none'}}>
            <Link to="/contacto.html" style={{color: 'white', textDecoration: 'none'}}>Contacto</Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;