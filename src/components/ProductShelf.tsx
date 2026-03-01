import { useEffect, useState } from 'react';
import type { Product } from '../types/product';
import { fetchProducts } from '../services/api';
import ProductCard from './ProductCard';
import './ProductShelf.scss';

interface ProductShelfProps {
    title?: string;
    showTabs?: boolean;
    onProductClick?: (product: Product) => void;
}

const ProductShelf: React.FC<ProductShelfProps> = ({
    title = "Produtos relacionados",
    showTabs = true,
    onProductClick
}) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const data = await fetchProducts();
                setProducts(data.products);
            } catch (error) {
                console.error('Error loading products:', error);
            } finally {
                setLoading(false);
            }
        };
        loadProducts();
    }, []);

    const tabs = ['CELULAR', 'ACESSÓRIOS', 'TABLETS', 'NOTEBOOKS', 'TVS', 'VER TODOS'];

    return (
        <section className="product-shelf container">
            <div className="product-shelf__header">
                <h2 className="product-shelf__title">{title}</h2>
                {showTabs ? (
                    <div className="product-shelf__tabs">
                        {tabs.map((tab, index) => (
                            <button key={tab} className={`product-shelf__tab ${index === 0 ? 'product-shelf__tab--active' : ''}`}>
                                {tab}
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="product-shelf__view-all">
                        <a href="#" className="product-shelf__view-all-link">Ver todos</a>
                    </div>
                )}
            </div>

            <div className="product-shelf__content">
                <button className="product-shelf__arrow product-shelf__arrow--left"></button>
                <div className="product-shelf__list">
                    {loading ? (
                        <p>Carregando produtos...</p>
                    ) : (
                        products.slice(0, 4).map((product, index) => (
                            <ProductCard
                                key={index}
                                product={product}
                                onClick={onProductClick}
                            />
                        ))
                    )}
                </div>
                <button className="product-shelf__arrow product-shelf__arrow--right"></button>
            </div>
        </section>
    );
};

export default ProductShelf;
