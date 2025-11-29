import React from 'react';
import logo from '../assets/images/logo.png';

const Navbar = () => {
    return (
        <nav className='bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='flex justify-between items-center h-16'>
                    <div className='flex items-center space-x-3'>
                        <img className='h-10 w-10 rounded-full' src={logo} alt='logo' />
                        <span className='text-white text-xl font-bold'>Virtual Try-On</span>
                    </div>
                    <div className='flex-1 max-w-md mx-8'>
                        <input 
                            type='text' 
                            placeholder='Search outfits...' 
                            className='w-full px-4 py-2 rounded-lg border-0 focus:ring-2 focus:ring-purple-300 focus:outline-none shadow-sm' 
                        />
                    </div>
                    <div className='flex items-center space-x-4'>
                        <button className='text-white hover:text-purple-200 transition'>
                            <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
