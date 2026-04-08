 import React from 'react';
import { Link } from 'react-router';
 
 const Navbar = () => {
    return (
        <div>
            <nav className='bg-gray-800 py-2 text-white'>
                <ul className='flex justify-center gap-6'>
                    <li className='hover:text-blue-500'><Link to='/' >Home</Link></li>
                    <li className='hover:text-blue-500'><Link to='/about' >About</Link></li>
                    <li className='hover:text-blue-500'><Link to='/services' >Services</Link></li>
                    <li className='hover:text-blue-500'><Link to='/contact' >Contact</Link></li>
                </ul>
            </nav>
        </div>
    );
 };
 
 export default Navbar;