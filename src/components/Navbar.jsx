import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from "react-router-dom";
import LogoCompany from '../../src/components/images/About/team/logo.png';

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [langOpen, setLangOpen] = useState(false);
    const { i18n, t } = useTranslation();
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
          setLangOpen(false);
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Update direction when language changes
    useEffect(() => {
      const direction = i18n.language === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.dir = direction;
      document.documentElement.lang = i18n.language;
    }, [i18n.language]);

    const changeLanguage = (lng) => {
      i18n.changeLanguage(lng);
      document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = lng;
      setLangOpen(false);
      
      // Save to localStorage
      localStorage.setItem('preferredLanguage', lng);
    };

    const currentLang = i18n.language === 'ar' ? 'العربية' : 'English';
    const currentFlag = i18n.language === 'ar' ? '🇸🇦' : '🇺🇸';

    return (
      <div className="font-poppins">
        <nav className="bg-white bg-opacity-60 backdrop-blur fixed px-2 p-1 sm:h-auto sm:w-full w-screen z-20 left-0 right-0 top-0 shadow-sm">
          {/* desktop nav */}
          <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto sm:px-4 pb-2 pt-2 text-black">
            <Link to="/" className="flex items-center group">
              <div className="w-12 h-12 overflow-hidden flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <img
                  src={LogoCompany}
                  className="w-full h-full object-contain scale-[2.2]"
                  alt="Logo"
                />
              </div>
              <span className="ml-4 rtl:mr-4 rtl:ml-0 text-blue-500 font-semibold text-xl transition-colors duration-300 group-hover:text-blue-600">
                Zyntra
              </span>
            </Link>

            <div className="flex">
              <ul className="sm:flex justify-center hidden gap-1">
                <li className="p-2 px-3 text-blue-500 hover:text-blue-800 font-bold cursor-pointer transition-all duration-200 relative group">
                  <Link to="/">{t('nav.home')}</Link>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </li>
                <li className="p-2 px-3 text-blue-500 hover:text-blue-800 font-bold cursor-pointer transition-all duration-200 relative group">
                  <Link to="/about">{t('nav.about')}</Link>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </li>
                <li className="p-2 px-3 text-blue-500 hover:text-blue-800 font-bold cursor-pointer transition-all duration-200 relative group">
                  <Link to="/services">{t('nav.services')}</Link>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </li>
                <li className="p-2 px-3 text-blue-500 hover:text-blue-800 font-bold cursor-pointer transition-all duration-200 relative group">
                  <Link to="/blogs">{t('nav.blogs')}</Link>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </li>
                <li className="p-2 px-3 text-blue-500 hover:text-blue-800 font-bold cursor-pointer transition-all duration-200 relative group">
                  <Link to="/contact">{t('nav.contact')}</Link>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </li>
              </ul>
            </div>

            <div className="flex items-center gap-2">
              {/* Enhanced Language Dropdown */}
              <div className="relative hidden sm:block" ref={dropdownRef}>
                <button
                  onClick={() => setLangOpen(!langOpen)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 
                           hover:from-blue-100 hover:to-purple-100 rounded-lg text-gray-700 font-medium 
                           transition-all duration-300 border border-blue-100 hover:border-blue-200 
                           hover:shadow-md active:scale-95"
                  aria-label="Change language"
                  aria-expanded={langOpen}
                >
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                  </svg>
                  <span className="hidden md:inline">{currentLang}</span>
                  <span className="md:hidden text-xl">{currentFlag}</span>
                  <svg 
                    className={`w-4 h-4 transition-transform duration-300 ${langOpen ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {/* Enhanced Dropdown Menu */}
                <div
                  className={`absolute top-full mt-2 ${
                    i18n.language === 'ar' ? 'left-0' : 'right-0'
                  } bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden min-w-[220px]
                             transition-all duration-300 origin-top ${
                    langOpen 
                      ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
                      : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
                  }`}
                >
                  {/* Dropdown Header */}
                  <div className="px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                    <p className="text-sm font-semibold flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                      </svg>
                      {i18n.language === 'ar' ? 'اختر اللغة' : 'Select Language'}
                    </p>
                  </div>

                  {/* Language Options */}
                  <div className="py-2">
                    <button
                      onClick={() => changeLanguage('ar')}
                      className={`w-full px-4 py-3 flex items-center justify-between gap-3 transition-all duration-200 ${
                        i18n.language === 'ar'
                          ? 'bg-blue-50 text-blue-600'
                          : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🇸🇦</span>
                        <div className="text-right">
                          <p className="font-medium text-sm">العربية</p>
                          <p className="text-xs opacity-60">Arabic</p>
                        </div>
                      </div>
                      {i18n.language === 'ar' && (
                        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </button>

                    <button
                      onClick={() => changeLanguage('en')}
                      className={`w-full px-4 py-3 flex items-center justify-between gap-3 transition-all duration-200 ${
                        i18n.language === 'en'
                          ? 'bg-blue-50 text-blue-600'
                          : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🇺🇸</span>
                        <div className="text-left">
                          <p className="font-medium text-sm">English</p>
                          <p className="text-xs opacity-60">English</p>
                        </div>
                      </div>
                      {i18n.language === 'en' && (
                        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </button>
                  </div>

                  {/* Footer Tip */}
                  <div className="px-4 py-2 bg-gray-50 border-t border-gray-100">
                    <p className="text-xs text-gray-500 text-center">
                      {i18n.language === 'ar' 
                        ? 'سيتم تطبيق اللغة على كامل الموقع' 
                        : 'Language will apply site-wide'}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  window.scrollBy({
                    top: 1000,
                    left: 0,
                    behavior: "smooth",
                  });
                }}
                className="bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-2 text-white hidden sm:block 
                         rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 
                         hover:shadow-lg hover:scale-105 active:scale-95 font-medium"
              >
                {t('nav.getStarted')}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setOpen(!open)}
                className="sm:hidden p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-all duration-200 active:scale-95"
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {open ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Enhanced Mobile nav */}
          <div className={`${
            open ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
          } transition-all duration-300 ease-in-out`}>
            <div className="h-auto pb-4">
              <ul className="space-y-1">
                <li className="text-blue-500 hover:text-blue-800 hover:bg-blue-50 font-bold pl-8 cursor-pointer py-3 transition-all duration-200 rounded-lg">
                  <Link to="/" onClick={() => setOpen(false)}>{t('nav.home')}</Link>
                </li>
                <li className="text-blue-500 hover:text-blue-800 hover:bg-blue-50 font-bold pl-8 cursor-pointer py-3 transition-all duration-200 rounded-lg">
                  <Link to="/about" onClick={() => setOpen(false)}>{t('nav.about')}</Link>
                </li>
                <li className="text-blue-500 hover:text-blue-800 hover:bg-blue-50 font-bold pl-8 cursor-pointer py-3 transition-all duration-200 rounded-lg">
                  <Link to="/services" onClick={() => setOpen(false)}>{t('nav.services')}</Link>
                </li>
                <li className="text-blue-500 hover:text-blue-800 hover:bg-blue-50 font-bold pl-8 cursor-pointer py-3 transition-all duration-200 rounded-lg">
                  <Link to="/blogs" onClick={() => setOpen(false)}>{t('nav.blogs')}</Link>
                </li>
                <li className="text-blue-500 hover:text-blue-800 hover:bg-blue-50 font-bold pl-8 cursor-pointer py-3 transition-all duration-200 rounded-lg">
                  <Link to="/contact" onClick={() => setOpen(false)}>{t('nav.contact')}</Link>
                </li>
              </ul>

              {/* Enhanced Mobile Language Switcher */}
              <div className="pl-8 pr-8 mb-4 mt-4">
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-100">
                  <p className="text-gray-700 font-semibold text-sm mb-3 flex items-center gap-2">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                    </svg>
                    {t('nav.language')}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => changeLanguage('ar')}
                      className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                        i18n.language === 'ar'
                          ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-105'
                          : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                      }`}
                    >
                      <span className="text-xl">🇸🇦</span>
                      <span>العربية</span>
                    </button>
                    <button
                      onClick={() => changeLanguage('en')}
                      className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                        i18n.language === 'en'
                          ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-105'
                          : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                      }`}
                    >
                      <span className="text-xl">🇺🇸</span>
                      <span>English</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex pl-8 pr-8">
                <button
                  type="button"
                  onClick={() => {
                    window.scrollBy({
                      top: 1000,
                      left: 0,
                      behavior: "smooth",
                    });
                    setOpen(false);
                  }}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-3 text-white 
                           rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 
                           hover:shadow-lg font-medium active:scale-95"
                >
                  {t('nav.getStarted')}
                </button>
              </div>
            </div>
          </div>
        </nav>
      </div>
    );
};

export default Navbar;