import React from 'react';
import Productlist from "./Component/Productlist";
import Footer from "../Footer/Footer";

const Product = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Productlist />
            <Footer />
        </div>
    );
};

export default Product;
