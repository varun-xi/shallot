export default function MenuSection() {
    return (
      <section className="w-full h-[35vh] md:h-screen md:snap-start flex shrink-0">
        
        {/* Left Side: Red Content */}
        <div className="w-[35%] h-full bg-[#E62E3D] flex flex-col justify-center px-4 md:px-20">
          <h2 className="text-white font-bold text-lg md:text-6xl leading-tight mb-2 md:mb-8">
            A menu that <br />
            will delight <br />
            your senses
          </h2>
          
          <div>
            <button className="bg-white text-[#E62E3D] text-[8px] md:text-base font-bold px-3 py-1 md:px-8 md:py-3 rounded-sm hover:bg-gray-100 transition-colors uppercase">
              Check Menu
            </button>
          </div>
        </div>
  
        {/* Right Side: Image */}
        <div 
          className="w-[50%] h-full bg-cover bg-center"
          style={{ backgroundImage: 'url("/assets/menuImg.jpg")' }}
        >
          {/* Optional: Chef credit overlay */}
          <div className="h-full w-full flex items-end justify-end p-2 md:p-8 bg-gradient-to-t from-black/50 to-transparent">
             <p className="text-white text-[6px] md:text-sm italic">Dishes prepared by: <br/>
             Francisco Andrade, Executive Chef</p>
          </div>
        </div>

        <div className="w-[15%] h-full bg-[#E62E3D] flex flex-col justify-center px-4 md:px-20">
          
        </div>
        
      </section>
    );
  }
  