import React from 'react';
import { FiFacebook, FiInstagram, FiTwitter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className='bg-pink-950 text-white py-16 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12'>

        {/* About Section */}
        <div>
          <h2 className='text-2xl font-bold mb-4'>Flor de Reina</h2>
          <p className='text-gray-200 mb-4'>Luxury fragrances crafted to elevate your senses. Explore our exquisite collections and experience the royal touch.</p>
          <div className='flex space-x-4'>
            <a href='#' className='hover:text-pink-400'><FiFacebook size={24} /></a>
            <a href='#' className='hover:text-pink-400'><FiInstagram size={24} /></a>
            <a href='#' className='hover:text-pink-400'><FiTwitter size={24} /></a>
          </div>
        </div>

       
        <div>
          <h2 className='text-2xl font-bold mb-4'>Contact</h2>
          <p className='flex items-center mb-2'><FiMail className='mr-2' /> info@flordereina.com</p>
          <p className='flex items-center mb-2'><FiPhone className='mr-2' /> +94 123 456 789</p>
          <p className='flex items-center'><FiMapPin className='mr-2' />12 florde palace, Colombo, Sri Lanka</p>
        </div>

        
        <div>
          <h2 className='text-2xl font-bold mb-4'>Newsletter</h2>
          <p className='text-gray-200 mb-4'>Subscribe to get latest updates and offers.</p>
          <form className='flex flex-col sm:flex-row gap-4'>
            <input type='email' placeholder='Your email' className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400'/>
            <button type='submit' className='px-6 py-3 bg-pink-600 rounded-lg font-semibold hover:bg-pink-700 transition'>Subscribe</button>
          </form>
        </div>

      </div>

      <div className='mt-12 border-t border-gray-700 pt-6 text-center text-gray-400'>
        &copy; 2025 Flor de Reina. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;