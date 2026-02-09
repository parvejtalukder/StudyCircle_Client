import React from 'react';
import { Outlet } from 'react-router';
import Header from '../../Template/Header/Header';
import Footer from '../../Template/Footer/Footer';
import ARR from '../../Template/Footer/ARR';

const Root = () => {
    return (
        // max-w-6xl mx-auto
        <div className='ourFont'>
            <Header></Header>
            <main className='hero min-h-screen'>
                <Outlet></Outlet>
            </main>
            <Footer></Footer>
            <ARR></ARR>
        </div>
    );
};

export default Root;