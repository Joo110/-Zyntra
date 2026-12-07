import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, Check, ChevronDown } from 'lucide-react';

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

const languages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' }
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle language change
  const handleLanguageChange = (langCode: string) => {
    i18n.changeLanguage(langCode);
    document.documentElement.dir = langCode === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = langCode;
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 
                   backdrop-blur-sm border border-white/20 transition-all duration-300
                   hover:scale-105 active:scale-95"
        aria-label="Change language"
        aria-expanded={isOpen}
      >
        <Globe className="w-5 h-5" />
        <span className="hidden sm:inline font-medium">
          {currentLanguage.nativeName}
        </span>
        <span className="sm:hidden font-medium">
          {currentLanguage.flag}
        </span>
        <ChevronDown 
          className={`w-4 h-4 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      <div
        className={`absolute top-full mt-2 ${
          i18n.language === 'ar' ? 'left-0' : 'right-0'
        } min-w-[200px] bg-white dark:bg-gray-800 rounded-xl shadow-2xl 
                   border border-gray-200 dark:border-gray-700 overflow-hidden
                   transition-all duration-300 origin-top ${
          isOpen 
            ? 'opacity-100 scale-100 translate-y-0' 
            : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
        }`}
      >
        {/* Dropdown Header */}
        <div className="px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
          <p className="text-sm font-semibold flex items-center gap-2">
            <Globe className="w-4 h-4" />
            {i18n.language === 'ar' ? 'اختر اللغة' : 'Select Language'}
          </p>
        </div>

        {/* Language Options */}
        <div className="py-2">
          {languages.map((language) => {
            const isActive = language.code === i18n.language;
            
            return (
              <button
                key={language.code}
                onClick={() => handleLanguageChange(language.code)}
                className={`w-full px-4 py-3 flex items-center justify-between gap-3
                           transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{language.flag}</span>
                  <div className={`text-${i18n.language === 'ar' ? 'right' : 'left'}`}>
                    <p className="font-medium text-sm">{language.nativeName}</p>
                    <p className="text-xs opacity-60">{language.name}</p>
                  </div>
                </div>
                
                {isActive && (
                  <Check className="w-5 h-5 text-blue-600 dark:text-blue-400 animate-in zoom-in duration-200" />
                )}
              </button>
            );
          })}
        </div>

        {/* Footer Tip */}
        <div className="px-4 py-2 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            {i18n.language === 'ar' 
              ? 'سيتم تطبيق اللغة على كامل الموقع' 
              : 'Language will apply site-wide'}
          </p>
        </div>
      </div>
    </div>
  );
}