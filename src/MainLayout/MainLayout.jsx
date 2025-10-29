import React from 'react';
import Navber from '../Shared/Navber';
import Footer from '../Shared/Footer';
import { Outlet } from 'react-router';

const MainLayout = () => {
    return (
        <div>
            <Navber/>
             <Outlet/>
             
            <Footer/>
        </div>
    );
};

export default MainLayout;