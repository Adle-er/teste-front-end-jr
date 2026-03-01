import './Header.scss';

const Header: React.FC = () => {
    return (
        <header className="header">
            <div className="header__top">
                <div className="container header__top-content">
                    <div className="header__top-items">
                        <div className="header__top-items__content">
                            <img src="src/assets/images/shieldCheck.png" alt="" />
                            <span>Compra <span className="header__top-items__dif">100% segura</span></span>
                        </div>
                        <div className="header__top-items__content">
                            <img src="src/assets/images/truck.png" alt="" />
                            <span><span className="header__top-items__dif">Frete grátis</span> acima de R$ 200</span>
                        </div>
                        <div className="header__top-items__content">
                            <img src="src/assets/images/creditCard.png" alt="" />
                            <span><span className="header__top-items__dif">Parcele</span> suas compras</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="header__main">
                <div className="container header__main-content">
                    <div className="header__logo">
                        <img src="src/assets/images/logo.png" alt="Letra E e C em destaques envolto por um círculo amarelo e o texto onverse ao lado. Formando o nome da loja: Econverse" title='Logo da loja Econverse' />
                    </div>
                    <div className="header__search">
                        <input type="text" placeholder="O que você está procurando?" />
                        <button className="header__search-btn">
                            <img src="src/assets/images/magnifyingGlass.png" alt="Contornos do desenho de uma lupa" title='Buscar' />
                        </button>
                    </div>
                    <div className="header__actions">
                        <div className="header__action-item"><img src="src/assets/images/orders.png" alt="Contornos do desenho de uma caixa de embalagem" title='Meus pedidos' /></div>
                        <div className="header__action-item"><img src="src/assets/images/heart.png" alt="Contornos do desenho de um coração" title='Meus favoritos' /></div>
                        <div className="header__action-item"><img src="src/assets/images/userCircle.png" alt="Contornos da silhueta de uma pessoa envolta em um círculo" title='Minha conta' /></div>
                        <div className="header__action-item"><img src="src/assets/images/shoppingCart.png" alt="Contornos de um carrinho de supermercado" title='Meu carrinho' /></div>
                    </div>
                </div>
            </div>

            <nav className="header__nav">
                <div className="container">
                    <ul className="header__nav-list">
                        <li><a href="#" title='Todas categorias'>Todas Categorias</a></li>
                        <li><a href="#" title='Supermercado'>Supermercado</a></li>
                        <li><a href="#" title='Livros'>Livros</a></li>
                        <li><a href="#" title='Moda'>Moda</a></li>
                        <li><a href="#" title='Lançamentos'>Lançamentos</a></li>
                        <li><a href="#" className="header__nav-active" title='Ofertas do dia'>Ofertas do Dia</a></li>
                        <li><a href="#" title="Assinatura"><img src="src/assets/images/crownSimple.png" alt="" />Assinatura</a></li>
                    </ul>
                </div>
            </nav>
        </header>
    );
};

export default Header;
