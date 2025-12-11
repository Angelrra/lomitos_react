import React from 'react';
const Lomos = () => {
    const lomoProducts = [
        {
            id: 1,
            title: "Lomo Completo",
            price: "17.000.-",
            imageSrc: "../assets/img/lomos/lomos.jpg",
            description: "Carne de lomo, tomate, lechuga, huevo, queso pategras, jamón, mayo casera y un toque de mostaza",
            buttonClass: "mt-auto mx-auto" 
        },
        {
            id: 2,
            title: "Lomo + cebolla (25cm )",
            price: "19.000.-",
            imageSrc: "../assets/img/lomos/lomo-cebolla.jpg",
            description: "Lomo completo más cebolla salteada al vino",
            buttonClass: ""
        },
        {
            id: 3,
            title: "Lomo roquefort (25 cm)",
            price: "21.000.-",
            imageSrc: "../assets/img/lomos/lomo-roquefort.png",
            description: "Carne de lomo, lechuga, tomate, jamón, queso, huevo, mayo casera, un toque de mostaza, abundante queso roquefort.",
            buttonClass: ""
        },
    ];

    const LomoCard = ({ title, price, imageSrc, description, buttonClass }) => (
        <div className="card custom-card" style={{ width: '18rem' }}>
            <div className="card-price">${price}</div>
            <img src={imageSrc} className="card-img-top" alt={title} />
            <div className="card-body d-flex flex-column"> 
                <h5 className="card-title">{title}</h5>
                <p className="card-text">{description}</p>
                <a href="#" className={`btn btn-success ${buttonClass}`}>Agregar</a> 
            </div>
        </div>
    );

    return (
        <div id="index" className="bg-secondary">
            <h3 className="space-grotesk-700">Lomos</h3>
            <main>
                <article className="container-xl d-flex flex-row justify-content-evenly my-4">
                    {lomoProducts.map(product => (
                        <LomoCard 
                            key={product.id} 
                            title={product.title}
                            price={product.price}
                            imageSrc={product.imageSrc}
                            description={product.description}
                            buttonClass={product.buttonClass}
                        />
                    ))}
                </article>
            </main>            
        </div>
    );
};
export default Lomos;