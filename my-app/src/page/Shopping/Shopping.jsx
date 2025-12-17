import React, { useMemo } from "react";
import "./Shopping.css";

function Shopping({ cart, removeFromCart, updateQuantity }) {
    const totals = useMemo(() => {
        const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        // Sadə nümunə: 38% endirim (və ya serverdən gələn endirim)
        const discount = Math.round(totalPrice * 0.38 * 100) / 100;
        const finalPrice = Math.max(0, totalPrice - discount);
        return { totalPrice, discount, finalPrice };
    }, [cart]);

    return (
        <div className="shopping-container">
            <div className="shopping-content">
                {/* Sol tərəf - məhsullar */}
                <section className="cart-items">

                    <div className="cart-header">
                        <h2>Səbət (Məhsul sayı: {cart.length})</h2>
                    </div>

                    <ul className="cart-list">

                        {cart.length === 0 ? (
                            <p>Səbət boşdur</p>
                        ) : (
                            cart.map(item => (

                                <li key={item.id} className="cart-item">
                                    <img src={item.image} alt={item.name} />
                                    <div className="item-info">
                                        <h4>{item.name}</h4>
                                        <p>Qiymət: {item.price} ₼</p>
                                        <div className="qty-controls">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                        </div>
                                    </div>
                                    <div className="item-actions">
                                        <button onClick={() => removeFromCart(item.id)}>Sil</button>
                                    </div>
                                </li>
                            ))
                        )}
                    </ul>
                </section>

                {/* Sağ tərəf - ümumi məbləğ */}
                <aside className="cart-summary">
                    <h3>Xülasə</h3>

                    <div className="summary-lines">
                        <p><strong>Məhsul sayı:</strong> {cart.reduce((sum, i) => sum + i.quantity, 0)} əd.</p>

                        {cart.map(i => (
                            <p key={i.id}>
                                {i.name} ({i.quantity} ədəd) — {(i.price * i.quantity).toFixed(2)} ₼
                            </p>
                        ))}

                        <hr />
                        <p><strong>Ümumi məbləğ:</strong> {totals.totalPrice.toFixed(2)} ₼</p>
                        <p><strong>Endirim məbləği:</strong> {totals.discount.toFixed(2)} ₼</p>
                        <p><strong>Yekun məbləğ:</strong> {totals.finalPrice.toFixed(2)} ₼</p>
                    </div>

                    <button className="checkout-btn">Sifarişi rəsmiləşdir</button>
                    <button className="one-click-btn">Bir kliklə al</button>
                </aside>
            </div>
            <div className="voidd-hisse">
            </div>
        </div>
    );
}

export default Shopping;