import { useState } from 'react';
import type { Product } from '../types/product';
import './ProductModal.scss';

interface ProductModalProps {
    product: Product | null;
    onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
    const [quantity, setQuantity] = useState(1);

    if (!product) return null;

    const formattedPrice = product.price.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });

    const handleIncrement = () => setQuantity(prev => prev + 1);
    const handleDecrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

    return (
        <div className="product-modal" onClick={onClose}>
            <div className="product-modal__content" onClick={(e) => e.stopPropagation()}>
                <button className="product-modal__close" onClick={onClose}>×</button>
                <div className="product-modal__body">
                    <div className="product-modal__image">
                        <img src={product.photo} alt={product.productName} />
                    </div>
                    <div className="product-modal__info">
                        <h2 className="product-modal__name">{product.productName}</h2>
                        <p className="product-modal__price">{formattedPrice}</p>
                        <p className="product-modal__description">
                            {product.descriptionShort}
                        </p>
                        <a href="#" className="product-modal__link">Veja mais detalhes do produto &gt;</a>

                        <div className="product-modal__actions">
                            <div className="product-modal__quantity">
                                <button onClick={handleDecrement}>-</button>
                                <span>{quantity.toString().padStart(2, '0')}</span>
                                <button onClick={handleIncrement}>+</button>
                            </div>

                            <button className="product-modal__buy">Comprar</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductModal;
