import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import LOGO_RR from '../assets/LOGO_RR.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
  document.body.style.overflow = isOpen ? "hidden" : "auto";
}, [isOpen]);

  return (
    <>
     
      <nav className="fixed top-0 left-0 w-full z-50 bg-gray-900/40 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-1 flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-white"
            onClick={() => setIsOpen(false)}
          >
            <img src={LOGO_RR} alt="Logo" className="h-13 w-auto rounded-full" />
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex space-x-8 text-gray-200 font-medium">
            <li><Link to="/" className="hover:text-blue-400">Home</Link></li>
            <li><Link to="/about" className="hover:text-blue-400">About Us</Link></li>
            <li><Link to="/services" className="hover:text-blue-400">What We Provide</Link></li>
            <li><Link to="/contact" className="hover:text-blue-400">Contact</Link></li>
          </ul>

          {/* Desktop CTA */}
           <Link
             to="/book-appointment"
             className="hidden md:inline-flex items-center justify-center
                        bg-blue-500 text-white
                        px-3 py-1.5
                        rounded-full
                        text-sm lg:text-base
                        hover:bg-blue-600 transition"
           >
             Book Home Visit
           </Link>




          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Full Screen Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-gray-900 flex flex-col">
          
          {/* Top Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                      {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-white"
            onClick={() => setIsOpen(false)}
          >
            <img src={LOGO_RR} alt="Logo" className="h-13 w-auto rounded-full" />
          </Link>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              className="text-white"
            >
              <X size={30} />
            </button>
          </div>

          {/* Menu Items */}
          <div className="flex-1 flex flex-col items-center justify-center space-y-8 text-xl text-gray-200 font-medium">
            <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-blue-400">
              Home
            </Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className="hover:text-blue-400">
              About Us
            </Link>
            <Link to="/services" onClick={() => setIsOpen(false)} className="hover:text-blue-400">
              What We Provide
            </Link>
            <Link to="/contact" onClick={() => setIsOpen(false)} className="hover:text-blue-400">
              Contact
            </Link>

            {/* CTA */}
            <Link
                to="/book-appointment"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center
                          bg-blue-500
                          px-3 py-1.5
                          rounded-full
                          text-base
                          hover:bg-blue-600 transition"
              >
              Book Home Visit
             </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
