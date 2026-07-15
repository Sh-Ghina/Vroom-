import { useState } from 'react';
import logo from '../assets/logoP.png'; 
import { HiMenu, HiX, HiSun, HiMoon } from 'react-icons/hi';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <nav className="w-full px-6 py-4 md:px-12 flex items-center justify-between bg-cream relative z-50">
      
      <div className="flex items-center min-w-[120px]">
        <img 
          src={logo}
          alt="Vroom Logo" 
          className="h-13 w-auto object-contain" 
        />
      </div>

      <div className="hidden md:flex w-full max-w-[900px] bg-navy rounded-full px-4 md:px-8 py-4 items-center justify-center gap-6 shadow-md absolute left-1/2 -translate-x-1/2">
        <a href="#home" className="text-cream text-sm font-medium relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-cream transition-all">Home</a>
        <a href="#about" className="text-cream/70 hover:text-cream text-sm font-medium transition-colors">About Us</a>
        <a href="#features" className="text-cream/70 hover:text-cream text-sm font-medium transition-colors">Features</a>
        <a href="#screens" className="text-cream/70 hover:text-cream text-sm font-medium transition-colors">App Screens</a>
        <a href="#become-driver" className="text-cream/70 hover:text-cream text-sm font-medium transition-colors">Become Driver</a>
      </div>

      <div className="flex items-center gap-2 min-w-[120px] justify-end">
        
        <button 
          onClick={toggleDarkMode}
          className="text-navy p-2 rounded-full hover:bg-lilac/30 transition-colors focus:outline-none"
          aria-label="Toggle Dark Mode"
        >
          {isDarkMode ? (
            <HiSun className="w-6 h-6 text-lilac rounded-full " />
          ) : (
            <HiMoon className="w-6 h-6 text-navy rounded-full" />
          )}
        </button>

        <div className="md:hidden">
          <button 
            onClick={toggleMenu}
            className="text-navy p-2 focus:outline-none transition-transform active:scale-90"
            aria-label="Toggle Menu"
          >
            {isOpen ? <HiX className="w-7 h-7" /> : <HiMenu className="w-7 h-7" />}
          </button>
        </div>
        
      </div>

      {isOpen && (
        <div className="absolute top-full left-6 right-6 mt-2 bg-navy rounded-2xl p-6 flex flex-col gap-4 shadow-xl md:hidden transition-all duration-300 ease-in-out">
          <a href="#home" onClick={toggleMenu} className="text-cream font-medium py-2 border-b border-cream/10 text-center">Home</a>
          <a href="#about" onClick={toggleMenu} className="text-cream/80 hover:text-cream font-medium py-2 border-b border-cream/10 text-center">About Us</a>
          <a href="#features" onClick={toggleMenu} className="text-cream/80 hover:text-cream font-medium py-2 border-b border-cream/10 text-center">Features</a>
          <a href="#screens" onClick={toggleMenu} className="text-cream/80 hover:text-cream font-medium py-2 border-b border-cream/10 text-center">App Screens</a>
          <a href="#become-driver" onClick={toggleMenu} className="bg-cream text-navy font-bold py-3 rounded-xl text-center shadow-md mt-2 transition-transform active:scale-95">Become Driver</a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;