import React from 'react';

// Datos de los enlaces sociales
const socialLinks = [
    { 
        name: 'Facebook', 
        href: 'http://www.facebook.com', 
        iconClass: 'fa-brands fa-facebook-f' 
    },
    { 
        name: 'Instagram', 
        href: 'http://www.instagram.com', 
        iconClass: 'fa-brands fa-square-instagram' 
    },
    { 
        name: 'YouTube', 
        href: 'http://www.youtube.com', 
        iconClass: 'fa-brands fa-youtube' 
    },
     { 
        name: 'Whatsapp', 
        href: 'https://wa.me/549261XXXXXXX', 
        iconClass: 'fa-brands fa-whatsapp' 
    },
   
];

const Socialsidebar = () => {
    return (
        // 1. Contenedor principal con la clase CSS 'sidebar-right'
        // Esto le da la posición fija, el fondo, el padding y el z-index.
        <aside className="sidebar-right"> 
            
            {/* 2. Lista de íconos con la clase CSS 'sidebar_social' */}
            <ul className="sidebar_social"> 
                {socialLinks.map((link) => (
                    <li key={link.name}>
                        {/* Se añade rel="noopener noreferrer" por seguridad al usar target="_blank" */}
                        <a target="_blank" href={link.href} rel="noopener noreferrer">
                            {/* Los íconos de Font Awesome */}
                            <i className={link.iconClass}></i>
                        </a>
                    </li>
                ))}
            </ul>
        </aside>
    );
};

// Exportación por defecto
export default Socialsidebar;