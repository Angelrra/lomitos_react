import React from 'react';


const Fritas = () => {
    
    
    const friteProducts = [
        {
            id: 1,
            title: "Papas fritas chicas (300g )",
            price: "4.500,-",
            imageSrc: "../assets/img/fritas/fritas_chicas.jfif",
            description: (
                <>
                    🍟 Porción chica ideal para acompañar. <br/>
                    Las mejores papas fritas, bien doradas, crujientes por fuera y suaves por dentro
                </>
            ),
        },
        {
            id: 2,
            title: "Papas grandes (600g)",
            price: "7.500,-",
            imageSrc: "../assets/img/empanadas/cuatroq.jpg", 
            description: (
                <>
                    🍟🍟 Porción grande perfecta para compartir (¡o para vos solito 😋!).
                </>
            ),
        },
    ];

    const FriteCard = ({ title, price, imageSrc, description }) => (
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

            <h3 className="space-grotesk-700">Papas Fritas</h3>
            <main>
                <article className="container-xl d-flex flex-row justify-content-evenly my-4">
                    {friteProducts.map(product => (
                        <FriteCard 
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


export default Fritas;