import React from 'react';

const Bebidas = () => {
    
    
    const drinkProducts = [
        {
            id: 200,
            title: "Coca Cola",
            price: "2.000,-",
            imageSrc: "../assets/img/bebidas/coca.jpg",
            description: "Clásica, sin azúcar y light",
        },
        {
            id: 201,
            title: "Jugo Citric",
            price: "2.500,-",
            imageSrc: "../assets/img/bebidas/jugo.jpg",
            description: "Naranja, Pomelo y Naranja-durazno",
        },
        {
            id: 202,
            title: "Cerveza Quilmes",
            price: "3.000,-",
            imageSrc: "../assets/img/bebidas/quilmes.jpg",
            description: "Lata Heineken, Corona, Imperial",
        },
        {
            id: 203,
            title: "Cerveza Andes",
            price: "3.000,-",
            imageSrc: "../assets/img/bebidas/andes.jpg",
            description: "Lata Heineken, Corona, Imperial",
        },
    ];
    const DrinkCard = ({ title, price, imageSrc, description }) => (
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
            <h3 className="space-grotesk-700">Bebidas</h3>
            <main>
                <article className="container-xl d-flex flex-row justify-content-evenly my-4">
                    {drinkProducts.map(product => (
                        <DrinkCard 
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


export default Bebidas;