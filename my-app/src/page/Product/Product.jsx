import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../../features/products/productsSlice";
import { useNavigate } from "react-router-dom";
import "./Product.css"
import SkeletonCard from "../../components/Skeleton/SkeletonCard"


function ProductList() {
    const dispatch = useDispatch();
    const products = useSelector((state) => state.products.items);
    const status = useSelector((state) => state.products.status);
    const navigate = useNavigate();


    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    if (status === "loading") {
        return (
            <div className="product-cards">
                {[...Array(6)].map((_, i) => (
                    <SkeletonCard key={i} />
                ))}
            </div>
        );
    }

    if (status === "failed") return <p>Xəta baş verdi</p>;

    return (
        <>
            <div className="product-listt">
                <div className="product-cards">
                    {Array.isArray(products) &&
                        products.map((p) => (
                            <div key={p.id} className="product-card-content">
                                <img src={p.thumbnail} alt={p.title} />
                                <div className="product-body">
                                    <h3>{p.title}</h3>
                                    <strong>{p.price}<i className="fa-solid fa-dollar-sign"></i></strong>
                                    <button onClick={() => navigate(`/product/${p.id}`)}>Ətraflı</button>
                                </div>
                            </div>
                        ))}
                </div>
            </div>
        </>
    );
}

export default ProductList;