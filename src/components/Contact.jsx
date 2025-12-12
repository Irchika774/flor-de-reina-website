import React from 'react';

const Contact = () => {
  return (
    <section id='contact' className='min-h-screen scroll-mt-20 bg-gradient-to-b from-pink-950 to-pink-800 py-16 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-7xl mx-auto'>
        {/* Header */}
        <div className='text-center mb-16'>
          <h1 className='text-4xl font-serif font-bold text-white mb-4'>Contact Us</h1>
          <p className='text-lg text-gray-200 max-w-2xl mx-auto'>
            Have questions or need assistance? Reach out to us, and our team will get back to you promptly.
          </p>
        </div>

        {/* Contact Form & Info */}
        <div className='bg-white p-10 rounded-2xl shadow-xl border border-gray-100'>
          <h2 className='text-2xl font-serif font-semibold text-gray-900 mb-6'>Send Us a Message</h2>

          <form className='space-y-6'>
            <div>
              <label className='block text-sm font-medium text-gray-800 mb-1'>Your Name</label>
              <input 
                type='text' 
                placeholder='John Doe' 
                className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-400 focus:border-transparent'/>
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-800 mb-1'>Your Email</label>
              <input 
                type='email' 
                placeholder='you@example.com' 
                className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-400 focus:border-transparent'/>
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-800 mb-1'>Message</label>
              <textarea 
                placeholder='Your message here...' 
                rows='5' 
                className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-400 focus:border-transparent'></textarea>
            </div>

            <button className='w-full py-3 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700 transition-colors'>Send Message</button>
          </form>

          {/* Contact Details */}
          <div className='mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-gray-700'>
            <div className='flex flex-col items-center text-center p-4 border border-gray-100 rounded-xl shadow-sm'>
              <span className='font-semibold text-lg mb-1'>Phone</span>
              <a href='tel:+94123456789' className='text-pink-600 hover:underline'>+94 123 456 789</a>
            </div>
            <div className='flex flex-col items-center text-center p-4 border border-gray-100 rounded-xl shadow-sm'>
              <span className='font-semibold text-lg mb-1'>Email</span>
              <a href='mailto:info@royalperfumes.com' className='text-pink-600 hover:underline'>flordereina.com</a>
            </div>
            <div className='flex flex-col items-center text-center p-4 border border-gray-100 rounded-xl shadow-sm'>
              <span className='font-semibold text-lg mb-1'>Address</span>
              <p>12 florde palace, Colombo, Sri Lanka</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;