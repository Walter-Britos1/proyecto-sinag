import { useState } from 'react';
import { Menu, X, ChevronDown, ChevronUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import logo from '@/img/LogoHoriz-Blanco.svg';
import english from '@/img/english.svg';
import spanish from '@/img/spanish.svg';
import portuguese from '@/img/portuguese.svg';
import location from '@/img/Ubicación-Icon.svg';
import mail from '@/img/Correo-Icon.svg';
import blog from '@/img/Blog-Icon.svg';
import clients from '@/img/Clientes-Icon.svg';
import Facebook from '@/img/Facebook-Icon.svg';
import Instagram from '@/img/Instagram-Icon.svg';
import Linkedin from '@/img/LinkedIn-Icon.svg';
import { useLanguagesSelector } from '@/hooks/useLanguagesSelector';
import { useScrollLock } from '@/hooks/useScrollLock';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const { isDropdownOpen, selectedLanguage, toggleDropdown, handleLanguageChange, languageMap } = useLanguagesSelector();
  const { scrolled } = useScrollLock(isOpen);
  const { t } = useTranslation();

  useScrollLock(isOpen);

  return (
    <>
      {/* Barra superior con logo y selector de idioma */}
      <div
        className={`
          bg-black flex justify-between items-center px-4 fixed top-0 left-0 w-full h-16 z-40
          transform transition-transform duration-300
          ${scrolled ? '-translate-y-full' : 'translate-y-0'}
        `}
      >
        {/* Logo alineado a la izquierda */}
        <Link to='/'>
          <img src={logo} alt='Logo de SINAG' className='w-28 h-28' aria-label='Ir al inicio de la página' />
        </Link>

        {/* Selector de idioma en el centro */}
        <div className='flex justify-center flex-1 relative'>
          <button
            onClick={toggleDropdown}
            className='flex items-center space-x-2 text-white py-1 px-3'
          >
            {selectedLanguage === 'Español' && (
              <img src={spanish} alt='Bandera de España' className='w-6 h-6' aria-label='Cambiar idioma a Español' />
            )}
            {selectedLanguage === 'English' && (
              <img src={english} alt='Bander de Inglaterra' className='w-6 h-6' aria-label='Cambiar idioma a Inglés' />
            )}
            {selectedLanguage === 'Portugués' && (
              <img src={portuguese} alt='Bandera de Brasil' className='w-6 h-6' aria-label='Cambiar idioma a Portugués' />
            )}
            <span>{selectedLanguage}</span>
            {isDropdownOpen && <ChevronUp className='w-4 h-4 text-white' />}
            {!isDropdownOpen && <ChevronDown className='w-4 h-4 text-white' />}
          </button>

          {/* Dropdown de idiomas */}
          <div
            className={`absolute top-12 left-1/2 transform -translate-x-1/2 w-32 bg-white z-20 rounded-lg shadow-md p-2 space-y-2 transition-all duration-300 ease-in-out ${
              isDropdownOpen
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4 pointer-events-none'
            }`}
          >
            {Object.keys(languageMap).map((language) => (
              <button
                key={language}
                onClick={() => handleLanguageChange(language)}
                className='flex items-center space-x-2 w-full text-left'
              >
                <img
                  src={
                    language === 'Español'
                      ? spanish
                      : language === 'English'
                      ? english
                      : portuguese
                  }
                  alt={language === 'Español' ? 'Bandera de España' : language === 'English' ? 'Bandera de Inglaterra' : 'Bandera de Brasil'}
                  className='w-6 h-6'
                />
                <span>{language}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Botón del menú móvil (siempre visible) */}
      <button
        className='fixed top-4 right-4 text-white z-50'
        aria-label='Abrir menú'
        onClick={() => setIsOpen(true)}
      >
        <Menu className='w-8 h-8 bg-black rounded-full' />
      </button>

      {/* Menú lateral desde la derecha */}
      {isOpen && (
        <div
          className={`
            px-14 fixed top-0 right-0 w-full h-full bg-black z-[999]
            transform transition-all duration-500 ease-in-out
            ${
              isOpen
                ? 'translate-x-0 opacity-100'
                : 'translate-x-full opacity-0'
            }
          `}
        >
          <button
            className='absolute top-5 right-4 text-white'
            aria-label='Cerrar menú'
            onClick={() => setIsOpen(false)}
          >
            <X className='w-8 h-8' />
          </button>

          <div className='flex flex-col items-center mt-16'>
            {/* Home con borde */}
            <div className='w-full border-b border-gray-300'>
              <Link
                to='/'
                onClick={() => setIsOpen(false)}
                className='text-white w-full text-left text-xl py-3 block'
              >
                {t('Home')}
              </Link>
            </div>

            {/* Sinag con borde */}
            <div className='w-full border-b border-gray-300'>
              <Link
                to='/sinag-sobre-nosotros'
                onClick={() => setIsOpen(false)}
                className='text-white w-full text-left text-xl py-3 block'
              >
                {t('Sinag')}
              </Link>
            </div>

            {/* Contenedor del botón de servicios y su submenú */}
            <div className='relative w-full border-b border-gray-300'>
              {/* Botón de Servicios */}
              <a
                href='#'
                className='text-white w-full text-left text-xl py-2 flex items-center justify-between'
                onClick={(e) => {
                  e.preventDefault();
                  setIsServicesOpen(!isServicesOpen);
                }}
              >
                {t('Services')}
                {isServicesOpen ? (
                  <ChevronUp className='w-4 h-4 text-white' />
                ) : (
                  <ChevronDown className='w-4 h-4 text-white' />
                )}
              </a>

              {/* Submenú de Servicios con posición absoluta */}
              <div
                className={`absolute left-0 w-full bg-black transition-all duration-300 ${
                  isServicesOpen
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible -translate-y-4'
                }`}
              >
                <div className='flex flex-col items-start pt-3 space-y-2'>
                  <Link
                    to='/sinag-desarrollo-web'
                    className='text-white w-full text-left text-xl py-2 pl-4 hover:bg-gray-800'
                    onClick={() => setIsOpen(false)}
                  >
                    {t('Web Development')}
                  </Link>
                  <Link
                    to='/sinag-desarrollo-ecommerce'
                    className='text-white w-full text-left text-xl py-3 pl-4 hover:bg-gray-800'
                    onClick={() => setIsOpen(false)}
                  >
                    {t('Ecommerce Development')}
                  </Link>
                  <Link
                    to='/sinag-desarrollo-aplicaciones'
                    className='text-white w-full text-left text-xl py-3 pl-4 hover:bg-gray-800'
                    onClick={() => setIsOpen(false)}
                  >
                    {t('Application Development')}
                  </Link>
                  <Link
                    to='/sinag-desarrollo-software'
                    className='text-white w-full text-left text-xl py-3 pl-4 hover:bg-gray-800'
                    onClick={() => setIsOpen(false)}
                  >
                    {t('Software Development')}
                  </Link>
                  <Link
                    to='/sinag-marketing-digital'
                    className='text-white w-full text-left text-xl py-3 pl-4 hover:bg-gray-800'
                    onClick={() => setIsOpen(false)}
                  >
                    {t('Marketing')}
                  </Link>
                </div>
              </div>
            </div>

            {/* Clients con borde */}
            <div className='w-full border-b border-gray-300'>
              <Link
                to='/sinag-plan360'
                onClick={() => setIsOpen(false)}
                className='text-white w-full text-left text-xl py-3 block'
              >
                Plan 360
              </Link>
            </div>

            {/* Contact con borde */}
            <div className='w-full border-b border-gray-300'>
              <Link
                to='/sinag-contacto'
                onClick={() => setIsOpen(false)}
                className='text-white w-full text-left text-xl py-3 block'
              >
                {t('Contact')}
              </Link>
            </div>
          </div>

          {/* Botón Get Started */}
          <div className='w-full flex mt-6'>
            <a
              href='#contactForm'
              className='w-36 h-16 flex items-center justify-center text-black bg-[#f7ea21] font-semibold hover:opacity-80 transition-opacity'
              onClick={() => setIsOpen(false)}
            >
              {t('Get Started')}
            </a>
          </div>

          {/* Enlaces de contacto */}
          <div className='mt-10 flex items-center space-x-2 text-white pr-4 hover:scale-105 transition-transform duration-300'>
            <img src={location} alt='Ubicación' className='w-10 h-10' />
            <span>Argentina</span>
          </div>
          <a
            href='mailto:empezar@sinag.online'
            className='flex items-center space-x-2 text-white pr-4 hover:scale-105 transition-transform duration-300'
          >
            <img src={mail} alt='Correo' className='w-10 h-10' />
            <span>empezar@sinag.online</span>
          </a>
          <a
            href='#blog'
            className='flex items-center space-x-2 text-white pr-4 hover:scale-105 transition-transform duration-300'
            onClick={() => setIsOpen(false)}
          >
            <img src={blog} alt='Blog' className='w-10 h-10' />
            <span>Blog</span>
          </a>
          <a
            href='https://clientes.sinag.online'
            className='flex items-center space-x-2 text-white pr-4 hover:scale-105 transition-transform duration-300'
          >
            <img src={clients} alt='Clientes' className='w-10 h-10' />
            <span>{t('Customer Access')}</span>
          </a>

          {/* Redes Sociales */}
          <div className='flex items-center space-x-2 mt-10'>
            <a
              href='https://www.linkedin.com/company/sinagtech/'
              target='_blank'
              rel='noopener noreferrer'
            >
              <img
                src={Linkedin}
                alt='Linkedin'
                className='w-16 h-16 p-2 hover:scale-105 transition-transform duration-100'
              />
            </a>
            <a
              href='https://www.instagram.com/sinagtech'
              target='_blank'
              rel='noopener noreferrer'
            >
              <img
                src={Instagram}
                alt='Instagram'
                className='w-16 h-16 p-2 hover:scale-105 transition-transform duration-100'
              />
            </a>
            <a
              href='https://www.facebook.com/sinagtech'
              target='_blank'
              rel='noopener noreferrer'
            >
              <img
                src={Facebook}
                alt='Facebook'
                className='w-16 h-16 p-2 hover:scale-105 transition-transform duration-100'
              />
            </a>
          </div>
        </div>
      )}

      {/* Fondo con sombra cuando el menú está abierto */}
      {isOpen && (
        <div className='overflow-hidden fixed top-0 left-0 w-full h-full bg-black opacity-50 z-10' />
      )}
    </>
  );
}