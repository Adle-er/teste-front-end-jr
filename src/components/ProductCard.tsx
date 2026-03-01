import React from 'react';
import type { Product } from '../types/product';
import './ProductCard.scss';

interface ProductCardProps {
    product: Product;
    onClick?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
    const formattedPrice = product.price.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });

    const installmentPrice = (product.price / 2).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });

    return (
        <div className="product-card" onClick={() => onClick?.(product)}>
            <div className="product-card__image">
                <img src={product.photo} alt={product.productName} />
            </div>
            <div className="product-card__info">
                <h3 className="product-card__name">{product.productName}</h3>
                <p className="product-card__description">{product.descriptionShort}</p>
                <div className="product-card__pricing">
                    <span className="product-card__old-price">R$ 30,90</span>
                    <span className="product-card__price">{formattedPrice}</span>
                    <span className="product-card__installments">ou 2x de {installmentPrice} sem juros</span>
                </div>
                <p className="product-card__shipping">Frete grátis</p>
                <button className="product-card__button">Comprar</button>
            </div>
        </div>
    );
};

export default ProductCard;
