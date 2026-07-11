import phone from '../assets/phone.png';

function Hero() {
  return (
    <section id="home" className="w-full min-h-[calc(100vh-80px)] bg-cream px-6 md:px-12 lg:px-24 flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden relative">
      
      <div className="absolute top-10 right-[-10%] w-96 h-96 bg-lilac/30 rounded-full blur-3xl pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] left-[40%] w-72 h-72 bg-dark/5 rounded-full blur-2xl pointer-events-none z-0"></div>

      <div className="flex-1 flex flex-col items-start gap-6 max-w-xl z-10 text-left">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark leading-tight">
          Vroom - Your Smart <br />
          Ride, <span className="text-blue">Reimagined</span>
        </h1>
        
        <p className="text-dark/70 text-base md:text-lg leading-relaxed max-w-lg">
          A seamless, reliable, and real-time ride-hailing platform bridging 
          riders and drivers across Syria. Experience elite reliability with 
          every booking.
        </p>

        <button className="bg-navy hover:bg-blue text-cream font-semibold px-8 py-4 rounded-xl shadow-lg transition-all duration-300 transform active:scale-95 mt-2 ">
          Download App
        </button>
      </div>

        <div className="flex-1 flex justify-center md:justify-end items-end relative z-10 w-full">      
        <div className="relative w-[280px] sm:w-[290px] md:w-[290px] lg:w-[320px] aspect-[9/18] bg-navy rounded-[40px] p-3 shadow-2xl border-4 border-dark/10 transition-transform duration-500 hover:rotate-1">
          
          <div className="w-full h-full rounded-[32px] overflow-hidden bg-cover bg-center relative" 
               style={{ backgroundImage: `url(${phone})` }}>
            
            <div className="absolute bottom-4 left-4 right-4 bg-cream p-4 rounded-2xl shadow-lg flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-navy rounded-full flex items-center justify-center text-cream text-xs">🚗</div>
                  <div>
                    <h4 className="text-dark font-bold text-xs sm:text-sm">Economy Ride</h4>
                    <p className="text-dark/50 text-[10px] sm:text-xs">Arriving in 4 mins</p>
                  </div>
                </div>
                <span className="text-dark font-bold text-xs sm:text-sm">$12.50</span>
              </div>
              <button className="w-full bg-navy text-cream text-xs sm:text-sm font-semibold py-2 rounded-xl text-center">
                Confirm Ride
              </button>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}

export default Hero;