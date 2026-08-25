import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Sparkles } from 'lucide-react';

const Navbar = () => {
  const [active, setActive] = useState('Home');
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];

  // Handle background blur strength on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-center py-4 px-4 transition-all duration-300">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-12 bg-blue-600/15 blur-2xl rounded-full pointer-events-none" />

      {/* Main Navbar Pill */}
      <nav
        className={`w-full max-w-6xl rounded-full px-5 py-3 flex items-center justify-between transition-all duration-300 border ${
          scrolled
            ? 'bg-[#0f172a]/90 backdrop-blur-xl border-indigo-500/30 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
            : 'bg-[#131824]/70 backdrop-blur-md border-gray-800/60 shadow-xl'
        }`}
      >
        
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-500 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform duration-300">
            R
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping" />
          </div>
          <span className="text-white font-bold text-lg tracking-wide group-hover:text-blue-400 transition-colors">
            Rahul RP <span className="text-blue-500 font-extrabold">.</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex items-center gap-1 bg-[#0b0f19]/60 px-4 py-1.5 rounded-full border border-gray-800/80 backdrop-blur-sm">
          {navLinks.map((link) => {
            const isActive = active === link;
            return (
              <li key={link} className="relative">
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setActive(link)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 block ${
                    isActive
                      ? 'text-white bg-gradient-to-r from-blue-600/80 to-indigo-600/80 shadow-md shadow-blue-500/20'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions (Theme Toggle, Hire Me & Mobile Menu Toggle) */}
        <div className="flex items-center gap-3">
          
          {/* Theme Toggle */}
          {/* <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2.5 text-gray-400 hover:text-yellow-400 transition-colors rounded-full hover:bg-white/10 border border-transparent hover:border-gray-800"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button> */}

          {/* Hire Me CTA (Desktop) */}
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2 text-xs font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-full hover:shadow-[0_0_20px_rgba(37,99,235,0.5)] hover:scale-105 transition-all duration-300 border border-blue-400/30"
          >
            <Sparkles size={14} className="text-cyan-300" />
            Contact Me
          </a>

          {/* Mobile Menu Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white rounded-xl bg-white/5 border border-gray-800"
            aria-label="Open Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

        </div>

      </nav>

      {/* Mobile Glassmorphic Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-20 bg-[#0f172a]/95 backdrop-blur-2xl border border-gray-800/80 rounded-3xl p-6 shadow-2xl z-50 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={() => {
                    setActive(link);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full px-4 py-3 rounded-2xl text-sm font-semibold flex items-center justify-between transition-all ${
                    active === link
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                      : 'text-gray-300 hover:bg-white/5'
                  }`}
                >
                  <span>{link}</span>
                  {active === link && <Sparkles size={16} className="text-cyan-300" />}
                </a>
              </li>
            ))}
          </ul>

          <div className="pt-2 border-t border-gray-800">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 text-center text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl block shadow-lg shadow-blue-600/30"
            >
             Contact Me
            </a>
          </div>
        </div>
      )}

    </header>
  );
};

export default Navbar;