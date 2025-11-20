// HeroSection.jsx
const HeroSection = () => {
    return (
      <section className="relative w-full h-screen">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://shallotsaustintexas.my.canva.site/_assets/media/615f1063b3ab1503cb00812856c4bb45.jpg" // Replace with your image path
            alt="Indian culinary dish"
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
  
        {/* Logo - Top Right */}
        <div className="absolute top-6 right-6 z-20">
          <div className="text-white">
            <h1 className="text-2xl font-serif">SHALLOTS</h1>
            <p className="text-xs tracking-wider">Modern Indian Cuisine</p>
          </div>
        </div>
  
        {/* Content - Bottom Right */}
        <div className="absolute bottom-20 right-6 left-6 z-10 text-white lg:right-20 lg:left-auto lg:max-w-md">
          <h2 className="text-4xl lg:text-6xl font-serif mb-4">
            <span className="font-light italic">Indian</span>
            <br />
            <span className="font-bold">culinary excellence</span>
          </h2>
          <p className="text-sm mb-6 lg:text-base">
            Taste the authentic menu curated from across India
          </p>
          <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded font-semibold uppercase tracking-wide transition-colors">
            Reserve
          </button>
        </div>
      </section>
    );
  };
  
  export default HeroSection;
  