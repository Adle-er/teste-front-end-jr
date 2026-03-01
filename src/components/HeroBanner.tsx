import React from 'react';
import './HeroBanner.scss';

const HeroBanner: React.FC = () => {
    return (
        <section className="hero">
            <div className="container hero__content">
                <h1 className="hero__title">
                    Venha conhecer nossas promoções
                </h1>
                <p className="hero__subtitle">
                    <span className="hero__subtitle__dif">50% Off</span> nos produtos
                </p>
                <button className="hero__button">
                    Ver produto
                </button>
            </div>
        </section>
    );
};

export default HeroBanner;
