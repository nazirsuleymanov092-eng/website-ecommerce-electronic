
import "./QuickWiev.css"
import React, { useState } from "react";
import { Link } from "react-router-dom";



const QuickWiev = ({ item, onClose }) => {
    const [qty, setQty] = useState(1);

    if (!item) return null;
    const decrease = () => setQty((q) => Math.max(1, q - 1));
    const increase = () => setQty((q) => q + 1);

    return (
        <div className="quick-view-overlay" onClick={onClose}>
            <div className="quick-view-modal" onClick={(e) => e.stopPropagation()}>

                <button className="close-btn" onClick={onClose}>×</button>

                <div className="Qv-content">
                    <div className="qv-left">
                        <img src={item.thumbnail} alt={item.title} />
                    </div>

                    <div className="qv-right">
                        <h2>{item.title}</h2>
                        <p className="qv-price">${item.price}</p>
                        <p className="qv-sku">SKU: {item.sku || "—"}</p>

                        <div className="quantity-control">
                            <div className="quantity-control-text">
                                <h3>Quantity*</h3>
                            </div>

                            <div className="quantity-control-btnn">
                                <button onClick={decrease}>−</button>
                                <output>{qty}</output>
                                <button onClick={increase}>+</button>
                            </div>

                        </div>
                        <button
                            className="add-to-cart"
                            onClick={() => alert(`${item.title} səbətə əlavə olundu ✅`)}
                        >
                            🛒 Səbətə əlavə et
                        </button>

                        <Link to={`/detail/${item.id}`} className="view-details-link">
                            Tam detallara bax
                        </Link>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default QuickWiev