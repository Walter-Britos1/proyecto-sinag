import { useState, useEffect, useRef } from 'react';
import MobileMenu from '@/components/MobileMenu/MobileMenu';
import LanguageSelector from '@/components/LanguageSelector/LanguageSelector';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Logo from '@/img/LogoHoriz-Negro.svg';

export default function NavBar() {
  const { t } = useTranslation();
  const location = useLocation();
  const [setIsServicesOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      <LanguageSelector />
      <div className='flex justify-between items-center w-full px-4 md:px-10'>
        <Link to='/' aria-label='Ir al inicio de la página web de SINAG'>
          <img src={Logo} alt='SINAG logo' className='mr-10 hidden md:block' />
        </Link>

        <div className='hidden md:flex space-x-12 relative'>
          {[
            { path: '/', label: t('Home') },
            { path: '/sinag-sobre-nosotros', label: t('Sinag') },
            { path: '/servicios', label: t('Services') },
            { path: '/sinag-plan360', label: 'Plan 360' },
            { path: '/sinag-contacto', label: t('Contact') },
          ].map((link) =>
            link.path !== '/servicios' ? (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-gray-700 after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-black after:transition-all after:duration-300 hover:after:w-full ${
                  location.pathname === link.path ? 'after:w-full' : ''
                }`}
              >
                {link.label}
              </Link>
            ) : (
              <div key={link.path} className='relative group' ref={menuRef}>
                <button className='relative text-gray-700 pb-2'>
                  {t('Services')}
                </button>
                <div className='absolute left-0 w-48 bg-white shadow-lg border rounded-md text-left z-[999] invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0'>
                  {[
                    {
                      path: '/sinag-desarrollo-web',
                      label: t('Web Development'),
                    },
                    {
                      path: '/sinag-desarrollo-ecommerce',
                      label: t('Ecommerce Development'),
                    },
                    {
                      path: '/sinag-desarrollo-aplicaciones',
                      label: t('Application Development'),
                    },
                    {
                      path: '/sinag-desarrollo-software',
                      label: t('Software Development'),
                    },
                    { path: '/sinag-marketing-digital', label: t('Marketing') },
                  ].map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className='block px-4 py-2 text-gray-700 hover:bg-gray-100'
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              </div>
            )
          )}
        </div>

        <Link
          to='/sinag-contacto'
          className='relative items-center justify-center w-36 h-16 font-medium group hidden md:block'
          aria-label='Ir al formulario de contacto de SINAG'
        >
          <span className='absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-black group-hover:-translate-x-0 group-hover:-translate-y-0'></span>
          <span className='absolute inset-0 w-full h-full bg-white border-2 border-black group-hover:bg-black'></span>
          <span className='relative flex items-center justify-center w-full h-full text-black group-hover:text-white'>
            {t('Get Started')}
          </span>
        </Link>
      </div>

      <div className='md:hidden'>
        <MobileMenu />
      </div>
    </>
  );
}
