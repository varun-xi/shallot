export default function DeliverySection() {
    return (
      <section className="w-full h-[30vh] md:h-screen md:snap-start bg-[#FDF6E9] relative shrink-0 flex items-center justify-center overflow-hidden">
        
        {/* Background Pattern (Optional) */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'url("/assets/pattern.png")', backgroundSize: '200px' }}
        ></div>
  
        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <h2 className="text-black font-bold text-2xl md:text-7xl uppercase leading-none mb-2 md:mb-12 tracking-tight">
            Our <br />
            Delivery <br />
            Partners
          </h2>
  
          {/* Delivery Icon / Truck */}
          <div className="text-4xl md:text-8xl text-black">
              {/* You can replace this with an <img src="/assets/truck.svg" /> */}
              🚚
          </div>
        </div>
      </section>
    );
  }
  