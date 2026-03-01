import React from 'react';
import './CategoryBar.scss';

const categories = [
    { id: 1, name: "Tecnologia", icon: <img src="src/assets/images/tecnologia.png" />, active: true },
    { id: 2, name: 'Supermercado', icon: <img src="src/assets/images/supermercados.png" />, active: false },
    { id: 3, name: 'Bebidas', icon: <img src="src/assets/images/whiskey.png" />, active: false },
    { id: 4, name: 'Ferramentas', icon: <img src="src/assets/images/ferramentas.png" />, active: false },
    { id: 5, name: 'Saúde', icon: <img src="src/assets/images/cuidados-de-saude.png" />, active: false },
    { id: 6, name: 'Esportes e Fitness', icon: <img src="src/assets/images/corrida.png" />, active: false },
    { id: 7, name: 'Moda', icon: <img src="src/assets/images/moda.png" />, active: false },
];

const CategoryBar: React.FC = () => {
    return (
        <section className="categories">
            <div className="container categories__container">
                {categories.map((cat) => (
                    <div key={cat.id} className={`categories__item ${cat.active ? 'categories__item--active' : ''}`}>
                        <div className="categories__icon">
                            {cat.icon}
                        </div>
                        <span className="categories__name">{cat.name}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CategoryBar;
