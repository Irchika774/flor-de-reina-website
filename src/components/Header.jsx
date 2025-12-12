import React, { useEffect, useState } from 'react';
import { FiHeart, FiMenu, FiSearch, FiShoppingCart, FiUser } from 'react-icons/fi';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 1, name: 'Home', link: '#home' },
    { id: 2, name: 'Product', link: '#products' },
    { id: 3, name: 'Categories', link: '#categories' },
    { id: 4, name: 'Offers', link: '#offers' },
    { id: 5, name: 'About', link: '#about' },
    { id: 6, name: 'Contact', link: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50">
      {/* Top Bar */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled ? 'backdrop-blur-lg shadow-lg py-2' : 'py-4'
        }`}
        style={{
          background: isScrolled
            ? 'linear-gradient(to right, #FDEBD0, #F9E4D4, #FEEBC3)'
            : 'linear-gradient(to right, #FCE8D5, #F9E1C8)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-3 md:gap-6">
          {/* Logo */}
          <div className="flex justify-between w-full md:w-auto items-center">
            <a
              href="/"
              className="text-3xl font-extrabold tracking-wide"
              style={{ color: '#B67B5A', textShadow: '2px 2px 6px rgba(0,0,0,0.2)' }}
            >
              Flor de Reina
            </a>
            <button
              className="md:hidden p-2 rounded hover:bg-[#FFEACF]/20 transition"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              <FiMenu size={26} style={{ color: '#8C5E3C' }} />
            </button>
          </div>

          {/* Search */}
          <div className="w-full md:flex max-w-sm">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search luxurious perfumes..."
                className="w-full px-3 py-2 text-sm border rounded-full focus:outline-none focus:ring-2 focus:ring-[#FFD699]"
                style={{
                  borderColor: '#D8A775',
                  color: '#5B3A2D',
                  backgroundColor: '#FFF8F0',
                  boxShadow: 'inset 0 0 6px rgba(216,167,117,0.2)',
                }}
              />
              <button
                className="absolute right-2 top-1/2 -translate-y-1/2"
                aria-label="Search button"
                style={{ color: '#D8A775' }}
              >
                <FiSearch size={18} />
              </button>
            </div>
          </div>

          {/* Icons */}
          <div className="flex items-center justify-end space-x-4 w-full md:w-auto">
            {['Wishlist', 'Cart', 'User'].map((type, idx) => {
              const icons = [<FiHeart size={22} />, <FiShoppingCart size={22} />, <FiUser size={22} />];
              return (
                <button
                  key={idx}
                  className="relative p-2 hover:text-[#FFD699] transition"
                  aria-label={type}
                >
                  {React.cloneElement(icons[idx], { style: { color: '#8C5E3C' } })}
                  {type !== 'User' && (
                    <span className="absolute -top-1 -right-1 text-xs rounded-full h-5 w-5 flex items-center justify-center bg-[#FFD699] text-white shadow-md">
                      {type === 'Wishlist' ? 3 : 5}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div
        style={{
          background: 'linear-gradient(to right, #F9E1C8, #FDEBD0)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="hidden md:flex justify-center py-3">
            <ul className="flex flex-wrap gap-x-6 text-sm font-medium text-[#8C5E3C]">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.link}
                    className="transition-colors hover:text-[#FFD699] font-semibold"
                    style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.15)' }}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-2 rounded-xl shadow-lg p-4 space-y-3 text-center bg-[#FFF8F0] text-[#8C5E3C]">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.link}
                  className="block font-medium hover:text-[#D8A775] transition"
                >
                  {item.name}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
