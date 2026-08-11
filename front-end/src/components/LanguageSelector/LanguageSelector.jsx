import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguagesSelector } from '@/hooks/useLanguagesSelector';
import english from '@/img/english.svg';
import spanish from '@/img/spanish.svg';
import portuguese from '@/img/portuguese.svg';
import location from '@/img/Ubicación-Icon.svg';
import mail from '@/img/Correo-Icon.svg';
import blog from '@/img/Blog-Icon.svg';
import clients from '@/img/Clientes-Icon.svg';

export default function LanguageSelector() {
  const { 
    isDropdownOpen,
    selectedLanguage, 
    toggleDropdown, 
    handleLanguageChange, 
    languageMap 
  } = useLanguagesSelector();
  const { t } = useTranslation();

  return (
    <div className='w-full bg-black h-12 hidden md:block'>
      <div className='flex justify-between px-6'>
        <div className='flex items-center space-x-3 mt-2'>
          <a
            href='#'
            aria-label='Ubicación física de SINAG'
            target='_blank'
            rel='noopener noreferrer'
            className='flex items-center space-x-2 text-white border-r border-white pr-4 hover:scale-105 transition-transform duration-300'
          >
            <img src={location} alt='Ubicación física de SINAG' className='w-10 h-10' />
            <span>Argentina</span>
          </a>
          <a
            href='mailto:empezar@sinag.online'
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Enviar un correo a SINAG'
            className='flex items-center space-x-2 text-white border-r border-white pr-4 hover:scale-105 transition-transform duration-300'
          >
            <img src={mail} alt='Correo' className='w-10 h-10' />
            <span>empezar@sinag.online</span>
          </a>
          <a
            href='#blog'
            aria-label='Ir al blog de SINAG'
            className='flex items-center space-x-2 text-white border-r border-white pr-4 hover:scale-105 transition-transform duration-300'
          >
            <img src={blog} alt='Blog de SINAG' className='w-10 h-10' />
            <span>Blog</span>
          </a>
          <a
            href='https://clientes.sinag.online'
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Acceso para clientes de SINAG'
            className='flex items-center space-x-2 text-white border-r border-white pr-4 hover:scale-105 transition-transform duration-300'
          >
            <img src={clients} alt='Clientes de SINAG' className='w-10 h-10' />
            <span>{t('Customer Access')}</span>
          </a>
        </div>
        {/* Language Selector */}
        <div className='mt-2 relative z-30 hidden md:block'>
          <button
            onClick={toggleDropdown}
            className='flex items-center space-x-2 text-white py-1 px-3'
            aria-label='Cambiar idioma'
          >
            {selectedLanguage === 'Español' && <img src={spanish} alt='Bandera de España' className='w-6 h-6' />}
            {selectedLanguage === 'English' && <img src={english} alt='Bander de Inglaterra' className='w-6 h-6' />}
            {selectedLanguage === 'Portugués' && <img src={portuguese} alt='Bandera de Brasil' className='w-6 h-6' />}
            <span>{selectedLanguage}</span>
            <ChevronDown className='w-4 h-4' />
          </button>
          {/* Dropdown */}
          <div
            className={`absolute top-15 right-0 w-32 bg-white rounded-lg shadow-md p-2 space-y-2 transition-all duration-300 ease-in-out ${isDropdownOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
              }`}
          >
            {Object.keys(languageMap).map((language) => (
              <button
                key={language}
                onClick={() => handleLanguageChange(language)}
                className='flex items-center space-x-2 w-full text-left'
                aria-label={`Cambiar a ${language}`}
              >
                <img
                  src={language === 'Español' ? spanish : language === 'English' ? english : portuguese}
                  alt={
                    language === 'Español'
                      ? 'Bandera de España'
                      : language === 'English'
                      ? 'Bander de Inglaterra'
                      : 'Bandera de Brasil'
                  }
                  className='w-6 h-6'
                />
                <span>{language}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}