import React from 'react';
import './Newsletter.scss';

const Newsletter: React.FC = () => {
    return (
        <section className="newsletter">
            <div className="container newsletter__content">
                <div className="newsletter__text">
                    <h2>Inscreva-se na nossa newsletter</h2>
                    <p>Assine a nossa newsletter e receba as novidades e conteúdos exclusivos da Econverse.</p>
                </div>
                <form className="newsletter__form" onSubmit={(e) => e.preventDefault()}>
                    <input type="text" placeholder="Digite seu nome" required />
                    <input type="email" placeholder="Digite seu e-mail" required />
                    <button type="submit">Inscrever</button>
                </form>
                <div className="newsletter__checkbox">
                    <input type="checkbox" id="terms" />
                    <label htmlFor="terms">Aceito os termos e condições</label>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
