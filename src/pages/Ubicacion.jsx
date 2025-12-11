import React from 'react';


const Ubicacion = () => {
    
    const mapIframeSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3351.690197415435!2d-68.83672402413336!3d-32.8534534736317!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x967e08be07a4b9ef%3A0xd45ada077420cd10!2sAv.%20San%20Mart%C3%ADn%201223%2C%20M5539%20Mendoza!5e0!3m2!1ses-419!2sar!4v1759178588377!5m2!1ses-419!2sar";

    return (
        <div id="index" className="bg-secondary">
            <main>
                <div className="hero-section">
                    <div className="hero-image-wrapper">
                        <div className="ubicacion-mapa">
                            <h2>📍 Nuestra Ubicación</h2>
                            <br/><br/>
                            Av. San Martín 1234<br/>
                            Mendoza, Argentina
                        </div>
                        
                      
                        <div className="ubicacion">
                            <iframe 
                                className="ubicacion2" 
                                src={mapIframeSrc} 
                                width="450px" 
                                height="350px" 
                                style={{ border: 0 }} 
                                allowFullScreen="" 
                                loading="lazy" 
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Ubicación del Restaurante" 
                            ></iframe>
                        </div>
                    </div>
                </div>
            </main>   
        </div>
    );
};

export default Ubicacion;