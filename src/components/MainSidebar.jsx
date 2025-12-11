import React from 'react';

// Datos para generar los enlaces de la barra lateral
const navLinks = [
    { 
        id: 'logo',
        iconSrc: '../assets/sidebar/lomito.png',
        logoSrc: '../assets/sidebar/menu.png',
        linkText: null,
        href: null
    },
    { 
        id: 'home',
        iconSrc: '../assets/sidebar/home-alt-2.png',
        linkText: 'Inicio',
        href: './' // Usar rutas de React Router (ej: '/') si aplica
    },
    { 
        id: 'lomos',
        iconSrc: '../assets/sidebar/lomo_icon.png',
        linkText: 'Lomos',
        href: './lomos.html'
    },
    { 
        id: 'hamburguesas',
        iconSrc: '../assets/sidebar/burger2.png',
        linkText: 'Hamburguesas',
        href: './hamburguesas.html'
    },
    { 
        id: 'empanadas',
        iconSrc: '../assets/sidebar/empanadas.png',
        linkText: 'Empanadas',
        href: './empanadas.html'
    },
    { 
        id: 'fritas',
        iconSrc: '../assets/sidebar/papas_fritas_icon.png',
        linkText: 'Papas fritas',
        href: './fritas.html'
    },
    { 
        id: 'bebidas',
        iconSrc: '../assets/sidebar/bebidas_icon.png',
        linkText: 'Bebidas',
        href: './bebidas.html'
    },
    { 
        id: 'ubicacion',
        iconSrc: '../assets/sidebar/ubicacion.png',
        linkText: 'Ubicación',
        href: './ubicacion.html'
    },
];

// -----------------------------------------------------------
// ✅ Nombre del componente ajustado a 'Mainsidebar'
// -----------------------------------------------------------
const Mainsidebar = () => {
    return (
        <aside className="sidebar">
            <ul className="sidebar_list">
                {navLinks.map((link) => (
                    <li key={link.id} className="sidebar_element">
                        
                        {/* Ícono principal */}
                        <img 
                            src={link.iconSrc} 
                            // Uso de className en lugar de class
                            className={link.id === 'logo' ? "sidebar_icon sidebar_icon-logo" : ""}
                            alt={link.linkText || "Icono"} 
                        />

                        {/* Contenedor del texto y logo extra */}
                        <div className="sidebar_hide">
                            {link.logoSrc && (
                                <img src={link.logoSrc} className="sidebar_logo" alt="Menú" />
                            )}
                            
                            {/* Enlace de navegación */}
                            {link.linkText && (
                                <p className="sidebar_text">
                                    {/* Si utilizas React Router, recuerda usar <Link to={link.href}> */}
                                    <a href={link.href}>{link.linkText} </a>
                                </p>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </aside>
    );
};

// ✅ Exportación por defecto para una importación limpia
export default Mainsidebar;