import React from 'react';
import aboutImage from '../assets/aboutImage.jpg';

const About = () => {
  return (
    <section id='about' className='min-h-screen scroll-mt-20 bg-gradient-to-b from-gray-50 to-white py-16 px-4 sm:px-6 lg:px-8'>
      <div className='flex flex-col lg:flex-row gap-12 items-center'>
        
        <div className='lg:w-1/2 relative rounded-2xl overflow-hidden h-96 shadow-2xl'>
          <img src={aboutImage} alt='Luxury Perfumes' className='w-full h-full object-cover'/>
          <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent'></div>
          <div className='absolute bottom-6 left-6 text-white'>
            <h3 className='text-3xl font-bold mb-2'>Since 2012</h3>
            <p className='text-sm'>Crafting timeless fragrances that define elegance and luxury.</p>
          </div>
        </div>

        
        <div className='lg:w-1/2 flex flex-col justify-center'>
          <h2 className='text-4xl font-bold text-amber-900 mb-6'>About Us</h2>
          <p className='text-lg text-gray-600 mb-6'>
            At our brand, we create luxurious perfumes with carefully selected ingredients, bringing a royal touch to every scent. Our passion is to craft fragrances that resonate with your personality and leave a lasting impression.
          </p>

          <div className='grid grid-cols-2 gap-6 mt-6'>
            <div className='bg-white p-6 rounded-xl shadow-md border border-amber-200 text-center'>
              <h4 className='font-semibold text-pink-600 text-2xl mb-2'>500+</h4>
              <p className='text-gray-600'>Unique Fragrances</p>
            </div>
            <div className='bg-white p-6 rounded-xl shadow-md border border-amber-200 text-center'>
              <h4 className='font-semibold text-pink-600 text-2xl mb-2'>50+</h4>
              <p className='text-gray-600'>Countries Worldwide</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;