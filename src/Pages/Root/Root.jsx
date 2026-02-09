import React from 'react';
import { Outlet } from 'react-router';
import Header from '../../Template/Header/Header';

const Root = () => {
    return (
        // max-w-6xl mx-auto
        <div className='ourFont'>
            <Header></Header>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;