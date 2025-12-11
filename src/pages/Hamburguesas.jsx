import React from 'react';

const Hamburguesas = () => {
    
    const burgerProducts = [
        {
            id: 1,
            title: "Hamburguesa clásica simple",
            price: "7.500,-",
            imageSrc: "../assets/img/hamburguesa/simple.jpg",
            description: "Lechuga, tomate, bastante queso pategras, mayo casera, un toque de mostaza (140g de carne )",
        },
        {
            id: 2,
            title: "Hamburguesa clásica doble",
            price: "10.000,-",
            imageSrc: "../assets/img/hamburguesa/doble.jpg",
            description: "Lechuga, tomate, bastante queso pategras, mayo casera, un toque de mostaza (280g de carne )",
        },
        {
            id: 3,
            title: "Hamburguesa triple",
            price: "13.000.-",
            imageSrc: "../assets/img/hamburguesa/triple.png",
            description: "Lechuga, tomate, bastante queso pategras, mayo casera, un toque de mostaza (420g de carne ).",
        },
    ];
    const HamburguesaCard = ({ title, price, imageSrc, description }) => (   
        <div className="card custom-card" style={{ width: '18rem' }}>
            <div className="card-price">${price}</div>
            <img src={imageSrc} className="card-img-top" alt={title} />
            <div className="card-body">
                <h5 className="card-title">{title}</h5>
                <p className="card-text">{description}</p>
                
                <a href="#" className="btn btn-success">Agregar</a>
            </div>
        </div>
    );

    return (
        
        <div id="index" className="bg-secondary">            
            <h3 className="space-grotesk-700">Hamburguesas</h3>
            
            <main>
                <article className="container-xl d-flex flex-row justify-content-evenly my-4">
                    {burgerProducts.map(product => (
                        <HamburguesaCard 
                            key={product.id} 
                            title={product.title}
                            price={product.price}
                            imageSrc={product.imageSrc}
                            description={product.description}
                        />
                    ))}
                </article>
            </main>


            
        </div>
    );
};

export default Hamburguesas;