import React, { useState, useEffect } from 'react';
import { Menu, X, Building2, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
  };

  const navLinks = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.projects'), href: '#projects' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex-shrink-0 flex items-center gap-2 cursor-pointer"
          >
            <div className={`p-2 rounded-lg ${scrolled ? 'bg-primary-50' : 'bg-white/10 backdrop-blur-sm'}`}>
              <Building2 className={`h-8 w-8 ${scrolled ? 'text-primary-600' : 'text-white'}`} />
            </div>
            <span className={`font-bold text-2xl ${scrolled ? 'text-primary-900' : 'text-white'}`}>
              {i18n.language === 'ar' ? 'المستقبل' : 'Future'}
            </span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className={`font-semibold transition-colors relative group ${
                    scrolled ? 'text-gray-600 hover:text-primary-600' : 'text-gray-100 hover:text-white'
                  }`}
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={toggleLanguage} 
                className={`flex items-center gap-1 hover:scale-110 transition-transform ${
                  scrolled ? 'text-gray-600 hover:text-primary-600' : 'text-white hover:text-primary-200'
                }`}
              >
                <Globe className="w-5 h-5" />
                <span className="uppercase font-bold text-sm">{i18n.language === 'ar' ? 'EN' : 'عربي'}</span>
              </button>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact" 
                className="bg-primary-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-primary-500/30"
              >
                {t('nav.book')}
              </motion.a>
            </div>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button onClick={toggleLanguage} className={scrolled ? 'text-gray-600' : 'text-white'}>
                <Globe className="w-5 h-5" />
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className={scrolled ? 'text-gray-600' : 'text-white'}>
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)} 
                  className="block px-4 py-3 rounded-lg text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
