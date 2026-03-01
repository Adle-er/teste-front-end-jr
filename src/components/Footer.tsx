import React from 'react';
import './Footer.scss';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="container footer__content">
                <div className="footer__brand">
                    <img src="src/assets/images/logo.png" className="footer__logo" alt="Letra E e C em destaques envolto por um círculo amarelo e o texto onverse ao lado. Formando o nome da loja: Econverse" title='Logo da loja Econverse' />
                    <p className="footer__brand-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                    <div className="footer__social">
                        <a href="#"><img src="src/assets/images/instagram.png" title="Instagram" alt="Logo Instagram" /></a>
                        <a href="#"><img src="src/assets/images/facebook.png" title="Facebook" alt="Logo Facebook" /></a>
                        <a href="#"><img src="src/assets/images/linkedin.png" title="LinkedIn" alt="Logo LinkedIn" /></a>
                    </div>
                </div>

                <div className="footer__divider"></div>

                <div className="footer__menus">
                    <div className="footer__menu-column">
                        <h3>Institucional</h3>
                        <ul>
                            <li><a href="#" title="Sobre Nós">Sobre Nós</a></li>
                            <li><a href="#" title="Movimento">Movimento</a></li>
                            <li><a href="#" title="Trabalhe conosco">Trabalhe conosco</a></li>
                        </ul>
                    </div>

                    <div className="footer__menu-column">
                        <h3>Ajuda</h3>
                        <ul>
                            <li><a href="#" title="Suporte">Suporte</a></li>
                            <li><a href="#" title="Fale Conosco">Fale Conosco</a></li>
                            <li><a href="#" title="Perguntas Frequentes">Perguntas Frequentes</a></li>
                        </ul>
                    </div>

                    <div className="footer__menu-column">
                        <h3>Termos</h3>
                        <ul>
                            <li><a href="#" title="Termos e Condições">Termos e Condições</a></li>
                            <li><a href="#" title="Política de Privacidade">Política de Privacidade</a></li>
                            <li><a href="#" title="Troca e Devolução">Troca e Devolução</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="footer__bottom">
                <div className="container">
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
