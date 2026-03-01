import React from 'react';
import './BrandsSection.scss';

const BrandsSection: React.FC = () => {
    const brands = [1, 2, 3, 4, 5];

    return (
        <section className="brands container">
            <h2 className="brands__title">Navegue por marcas</h2>
            <div className="brands__carousel">
                {brands.map((brand) => (
                    <div key={brand} className="brands__item">
                        <img src="src/assets/images/logo.png" alt="Letra E e C em destaques envolto por um círculo amarelo e o texto onverse ao lado. Formando o nome da loja: Econverse" title='Logo da loja Econverse' />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default BrandsSection;
