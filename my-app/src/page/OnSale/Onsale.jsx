import React, { useEffect } from "react";
import "./Onsale.css"
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../../features/products/productsSlice";



const Onsale = () => {

    const dispatch = useDispatch();
    const { items, status, error } = useSelector((state) => state.products);

    useEffect(() => {
        if (status === "idle") {
            dispatch(fetchProducts());
        }
    }, [status, dispatch]);

    if (status === "loading") return <p>Yüklənir...</p>;
    if (status === "failed") return <p>Xəta: {error}</p>;
    return (
        <>

            <div className="Onsale-Container">

                <div className="Onsale-text">
                    <h1>On Sale</h1>
                </div>

                <Swiper className="my-swiper-onsale"

                    modules={[Navigation, Pagination]}
                    spaceBetween={30}
                    slidesPerView={3}
                    navigation
                    pagination={{ clickable: true }}
                >
                    {items.map((e) => (

                        <SwiperSlide className="gooo-swiper-onsale" key={e.id}>
                            <img src={e.thumbnail} alt={e.title} />
                            <div className="card-body-onsale">
                                <h3>{e.title}</h3>
                                <p className="price-onsale">$ {e.price}</p>
                            </div>
                        </SwiperSlide>

                    ))}
                </Swiper>

                <div className="WiewALL">
                    <button>Wiew All</button>
                </div>

            </div>
        </>
    )
}

export default Onsale