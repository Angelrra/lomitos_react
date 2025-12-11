import React from 'react';


const Empanadas = () => {
    
    const empanadaProducts = [
        {
            id: 1,
            title: "Capresse",
            price: "11.000,-",
            imageSrc: "../assets/img/empanadas/caprese.jpg",
            description: "Queso mozzarella, tomate perita, albahaca, aceitunas negras y aceite de oliva extra virgen.",
        },
        {
            id: 2,
            title: "4 Quesos",
            price: "11.000,-",
            imageSrc: "../assets/img/empanadas/cuatroq.jpg",
            description: (
                <>
                    🧀Mozzarella para el derretido y la elasticidad. <br/>
                    🧀 Roquefort → para el toque fuerte y salado. <br/>
                    🧀 Parmesano → para el sabor intenso y seco. <br/>
                    🧀 Fontina
                </>
            ),
        },
        {
            id: 3,
            title: "Jamón y Queso",
            price: "11.000.-",
            imageSrc: "../assets/img/empanadas/jamonyqueso.jpg",
            description: (
                <>
                    🥓La combinación perfecta entre lo clásico y lo irresistible. masa casera dorada al horno, relleno cremoso con queso derretido y el sabor único del mejor jamón.
                </>
            ),
        },
        {
            id: 4,
            title: "Carne",
            price: "11.000,-",
            imageSrc: "../assets/img/empanadas/images.jpg",
            description: (
                <>
                    🥩 Carne jugosa: bien sabrosa y condimentada. Nuestras empanadas de carne son un clásico que despiertan todos los sentidos.
                </>
            ),
        },
    ];

    const EmpanadaCard = ({ title, price, imageSrc, description }) => (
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
            
            <h3 className="space-grotesk-700">Empanadas</h3>
            <main>
                <article className="container-xl d-flex flex-row justify-content-evenly my-4">
                    {empanadaProducts.map(product => (
                        <EmpanadaCard 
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

export default Empanadas;