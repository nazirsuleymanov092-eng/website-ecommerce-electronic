import React, { useEffect, useState } from "react";
import "./Search.css";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../../features/products/productsSlice"
import SkeletonCard from "../../components/Skeleton/SkeletonCard"



const Search = ({ addToCart }) => {
    const dispatch = useDispatch();
    const { items, status, error } = useSelector((state) => state.products);

    const [query, setQuery] = useState("");

    useEffect(() => {
        
        if (status === "idle") {
            dispatch(fetchProducts());
        }
    }, [status, dispatch]);

    // Filter logic
    const filtered = items.filter((p) => {
        const q = query.toLowerCase();
        return (
            p.title.toLowerCase().includes(q) ||
            p.brand?.toLowerCase().includes(q) ||
            p.description?.toLowerCase().includes(q) ||
            p.color?.toLowerCase().includes(q)
        );
    });

    return (

        <>
            <div className="search-page">
                <header className="search-header">
                    <h1>Məhsullar axtar</h1>
                    <div className="search-bar">
                        <input type="text" placeholder="Məs: iPhone, Laptop, TV..." value={query} onChange={(e) => setQuery(e.target.value)} />
                    </div>
                </header>
                <main className="results">
                    <h2>Nəticələr</h2>

                    {status === "loading" && (
                        <div className="product-grid">
                            {[...Array(6)].map((_, i) => (
                                <SkeletonCard key={i} />
                            ))}
                        </div>
                    )}

                    {status === "succeeded" && (
                        <div className="product-grid">
                            {filtered.map((p) => (
                                <div className="product-card" key={p.id}>
                                    <img src={p.thumbnail} alt={p.title} />
                                    <h3>{p.title}</h3>
                                    <p>{p.brand}</p>
                                    <span className="price">
                                        {p.price} <i className="fa-solid fa-dollar-sign"></i>
                                    </span>
                                    <button onClick={() => addToCart({
                                        id: p.id,
                                        name: p.title,
                                        price: p.price,
                                        image: p.thumbnail
                                    }, 1)}>Səbətə əlavə et</button>
                                </div>
                            ))}
                        </div>
                    )}


                    <div className="load-more">
                        <button>Daha çox yüklə</button>
                    </div>

                </main>
                <div className="voiddsearch-hisse">
                </div>
            </div>

        </>
    )
}

export default Search