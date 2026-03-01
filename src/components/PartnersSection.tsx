import React from 'react';
import './PartnersSection.scss';

const PartnersSection: React.FC = () => {
    return (
        <section className="partners container">
            <div className="partners__grid">
                <div className="partners__card">
                    <div className="partners__overlay">
                        <h2 className="partners__title">Parceiros</h2>
                        <p className="partners__text">Lorem ipsum dolor sit amet, consectetur</p>
                        <button className="partners__button">Confira</button>
                    </div>
                </div>
                <div className="partners__card">
                    <div className="partners__overlay">
                        <h2 className="partners__title">Parceiros</h2>
                        <p className="partners__text">Lorem ipsum dolor sit amet, consectetur</p>
                        <button className="partners__button">Confira</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PartnersSection;
