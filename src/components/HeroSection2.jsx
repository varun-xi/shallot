import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full bg-cream overflow-hidden">
      {/* Background Image - Food Dish */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute left-0 top-0 w-full h-full md:w-[90%] lg:w-[85%]">
          <img
            src="https://shallotsaustintexas.my.canva.site/assets/media/615f1063b3ab1503cb00812856c4bb45.jpg"
            alt="Indian Cuisine"
            className="w-full h-full object-cover object-center"
          />
        </div>
        
        {/* Decorative Overlay Pattern */}
        <div className="absolute inset-0 mix-blend-multiply opacity-10">
          <img
            src="https://shallotsaustintexas.my.canva.site/assets/media/ad8b3162d433824a61055dddeeebaab9.png"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Logo and Tagline - Top Right */}
      <div className="absolute top-8 right-8 md:top-12 md:right-12 lg:top-16 lg:right-24 z-10 text-right">
        {/* Logo Container */}
        <div className="flex flex-col items-end gap-3">
          {/* Onion Icon */}
          <div className="relative">
            <img
              src="https://shallotsaustintexas.my.canva.site/assets/media/dd5938437d85e746f86ec904ceeb6f76.png"
              alt="Shallots Logo"
              className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 object-contain"
            />
            {/* Small decorative onion */}
            <img
              src="https://shallotsaustintexas.my.canva.site/assets/media/893342e933708c96a07d88e440c0b1cc.png"
              alt=""
              className="absolute -bottom-2 -left-6 w-8 h-12 object-contain rotate-[-3deg]"
            />
          </div>
          
          {/* Brand Name */}
          <h1 className="font-title text-5xl md:text-6xl lg:text-7xl text-white uppercase tracking-[0.12em]">
            Shallots
          </h1>
          
          {/* Subtitle */}
          <p className="text-white text-sm md:text-base lg:text-lg font-body">
            Modern Indian Cuisine
          </p>
        </div>

        {/* Tagline */}
        <div className="mt-8 md:mt-12">
          <p className="text-white font-body font-bold italic text-lg md:text-xl lg:text-2xl leading-tight max-w-xs md:max-w-sm">
            Taste the authentic menu<br />curated from across India
          </p>
        </div>

        {/* Reserve Button */}
        <button className="mt-6 bg-coral hover:bg-coral/90 text-white font-bold uppercase px-8 py-4 rounded-full tracking-wider transition-all duration-300 hover:scale-105 shadow-lg">
          RESERVE
        </button>
      </div>

      {/* Main Headline - Left Side */}
      <div className="absolute bottom-16 left-8 md:bottom-24 md:left-16 lg:bottom-32 lg:left-24 z-10 max-w-2xl">
        {/* "Indian" in script font */}
        <div className="mb-4">
          <h2 className="font-script text-7xl md:text-8xl lg:text-9xl text-white leading-none drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
            Indian
          </h2>
        </div>
        
        {/* "culinary excellence" stacked */}
        <div className="relative">
          <h2 className="font-title text-5xl md:text-6xl lg:text-7xl text-white font-normal leading-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
            <span className="italic font-script text-6xl md:text-7xl lg:text-8xl">culinary </span>
            <span className="block font-bold">excellence</span>
          </h2>
        </div>

        {/* Decorative element */}
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
          <img
            src="https://shallotsaustintexas.my.canva.site/assets/media/dd5938437d85e746f86ec904ceeb6f76.png"
            alt=""
            className="w-12 h-12 opacity-75"
          />
        </div>
      </div>

      {/* Mobile-specific adjustments */}
      <style jsx>{`
        @media (max-width: 768px) {
          .font-script {
            text-shadow: 0 2px 10px rgba(0,0,0,0.6);
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
