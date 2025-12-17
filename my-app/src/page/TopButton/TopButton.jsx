import React, { useState, useEffect } from "react";
import "./TopButton.css";

const TopButton = () => {
    const [visible, setVisible] = useState(false);

    // scroll zamanı düyməni göstər/gizlət
    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setVisible(true);
            } else {
                setVisible(false);
            }
        };
        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    // yuxarıya qaytarma funksiyası
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        visible && (
            <button className="top-button" onClick={scrollToTop}>
                ↑
            </button>
        )
    );
};

export default TopButton;