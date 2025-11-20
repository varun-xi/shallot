import React from 'react';
// import HeroSection from './components/HeroSection';
import HeroSection from './components/HeroSection';
import MenuSection from './components/MenuSection';
import DeliverySection from './components/DeliverySection';

function App() {
  return (
    <div className="App">
      <HeroSection />
      <MenuSection />
      <DeliverySection />
      {/* Other sections will go here */}
    </div>
  );
}

export default App;
