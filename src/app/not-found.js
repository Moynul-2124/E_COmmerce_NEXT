
import Header from "./(mainlayout)/Componenets/Fixed/Header/Header";



import "./globals.css";

import React from 'react';
import Footer from "./(mainlayout)/Componenets/Fixed/Footer";

const notfound = () => {
    return (
        <div>

                <Header></Header>

            <div className='bg-white    text-center min-h-screen items-center flex flex-col justify-center  font-semibold text-5xl text-neutral-700'>





                <h1>404 ! Lost in Space</h1>
                <p>Not all who wander are lost… but this page is.</p>



            </div>

                <Footer></Footer>


        </div>
    );
};

export default notfound;