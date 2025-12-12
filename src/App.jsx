import React from 'react';
import Header from './components/Header.jsx';  // use default export
import Hero from './components/Hero.jsx';
import Product from './components/Product.jsx';
import Categories from './components/Categories.jsx';
import Offers from './components/Offers.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

const App = () => {
  return (
    <div>
      <Header />
      <Hero/>
      <Product/>
      <Categories/>
      <Offers/>
      <About/>
      <Contact/>
      <Footer/>
    </div>
  );
};

export default App;