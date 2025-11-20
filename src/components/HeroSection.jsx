export default function Hero() {
    return (
      <section 
        className="relative w-full h-[35vh] md:h-screen md:snap-start flex items-center justify-center shrink-0"
      >
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: 'url("/assets/heroImg.jpg")' }} 
        >
          <div className="absolute inset-0 bg-black/40"></div> {/* Dark Overlay */}
        </div>
  
      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col md:flex-row items-center md:items-end justify-between text-white px-4 mt-8 md:mt-0 gap-8">
        {/* Left column */}
        <div className="text-center md:text-left">
          <h1 className="font-serif text-3xl md:text-8xl leading-tight">
            Indian <br />
            <span className="italic font-light">culinary excellence</span>
          </h1>
        </div>

        {/* Right column */}
        <div className="text-center md:text-right space-y-2 md:space-y-4">
          {/* Logo simulation */}
          <p className="text-[10px] md:text-lg uppercase tracking-widest">Shallots</p>
          <p className="text-[10px] md:text-xl opacity-90 max-w-md md:ml-auto">
            Taste the authentic menu curated from across India
          </p>
          <button className="bg-red-600 hover:bg-red-700 text-white text-[10px] md:text-base px-4 py-1 md:px-8 md:py-3 rounded-sm transition-colors uppercase font-bold tracking-wide">
            Reserve
          </button>
        </div>
      </div>
      </section>
    );
  }
  