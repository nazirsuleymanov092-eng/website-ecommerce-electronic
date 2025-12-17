import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import QuickViewModal from "../../components/QuickWiev/QuickWiev";

import "./Detail.css";

const Detail = ({ addToCart }) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [similarProducts, setSimilarProducts] = useState([]);
    const [quickViewItem, setQuickViewItem] = useState(null);
    const [quantity, setQuantity] = useState(1);



    useEffect(() => {
        fetch(`https://dummyjson.com/products/${id}`)
            .then((res) => res.json())
            .then((data) => setProduct(data));
    }, [id]);

    // benzer mehsullar ucun //
    useEffect(() => {
        if (product) {
            fetch(`https://dummyjson.com/products/category/${product.category}`)
                .then((res) => res.json())
                .then((data) => {
                    const filtered = data.products.filter(p => p.id !== product.id);
                    setSimilarProducts(filtered);
                });
        }
    }, [product]);


    if (!product) return <p>Yüklənir...</p>;

    const decrease = () => setQuantity(prev => Math.max(1, prev - 1));
    const increase = () => setQuantity(prev => prev + 1);

    const handleAddToCart = () => {
        // Sadə struktur: id, title, price, thumbnail kimi əsas sahələri ötürürük
        const item = {
            id: product.id,
            name: product.title,
            price: product.price,
            image: product.thumbnail
        };
        addToCart(item, quantity);
        navigate("/shopping");
    };


    return (
        <div className="product-detail">

            <div className="Detail">
                <div className="detail-left">

                    <div className="detail-image">
                        {[1, 2, 3, 4, 5].map(i => (
                            <img key={i} src={product.thumbnail} alt="" />
                        ))}
                    </div>

                    <div className="Detail-image-main">
                        <img src={product.thumbnail} alt={product.title} />
                    </div>
                </div>

                <div className="detail-right">

                    <div className="detail-content">
                        <h1>{product.title}/{product.brand}</h1>
                        <h2 className="price">Qiymət: ${product.price}</h2>
                        <p>{product.description}</p>
                        <h3>Reytinq: {product.rating} ⭐</h3>
                        <strong>Məhsul kodu : {product.sku}</strong>
                        <h4>Stok: {product.availabilityStatus}</h4>
                    </div>


                    <div className="actions">
                        <div class="quantity-controlls" aria-label="Miqdar seçimi">
                            <button id="decreaseBtn" class="btn" aria-label="Azalt" type="button">−</button>
                            <output id="quantityOutput" htmlFor="decreaseBtn increaseBtn" aria-live="polite">1</output>
                            <button id="increaseBtn" class="btn" aria-label="Artır" type="button">+</button>
                        </div>

                        <div className="action-one">

                            <div className="action-buy">
                                <button>Indi al</button>
                            </div>
                            <div className="action-basket">
                                <button onClick={handleAddToCart}>Səbətə əlavə et</button>
                                <button id="favorite">♡ Sevimlilərə</button>
                            </div>

                            <Link to="/product">← Məhsul siyahısına qayıt</Link>

                        </div>


                    </div>


                </div>
            </div>


            <div className="Detail-two">
                <div className="detail-text">
                    <h1>Bənzər məhsullar</h1>
                </div>

                <div className="similar-products">
                    {similarProducts.length > 0 ? (
                        similarProducts.map((item) => (
                            <div key={item.id} className="similar-card">
                                <img src={item.thumbnail} alt={item.title} />
                                <div className="similar-body">
                                    <h3>{item.title}</h3>
                                    <p>${item.price}</p>
                                    <button onClick={() => setQuickViewItem(item)}>Ətraflı bax</button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>Bənzər məhsul tapılmadı</p>
                    )}
                </div>
            </div>

            {quickViewItem && (
                <QuickViewModal
                    item={quickViewItem}
                    onClose={() => setQuickViewItem(null)}
                />
            )}

        </div>

    );
};

export default Detail;