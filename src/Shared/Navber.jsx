import React from 'react';
import { Link } from 'react-router';
import Home from '../Pages/Home';
import About from '../Pages/About';
import Contac from '../Pages/Contac';
import Footer from './Footer';

const Navber = () => {
    return (
        <div>
            <ul className='flex text-3xl gap-10'>
                 <Link to={Home}>Home</Link>
                 <Link to={About}>About  </Link>
                 <Link to={Contac}>Contact</Link>
                 <Link to={Footer}>Footer </Link>
            </ul>
        </div>
    );
};

export default Navber;