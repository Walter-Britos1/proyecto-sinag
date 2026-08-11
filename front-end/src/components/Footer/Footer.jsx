import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import SINAGLogo from '@/img/LogoVertical-Blanco.svg';
import Facebook from '@/img/Facebook-Icon.svg';
import Instagram from '@/img/Instagram-Icon.svg';
import Linkedin from '@/img/LinkedIn-Icon.svg';
import bgFooter from '@/img/bg-footer.svg';

export default function Footer() {
  const { t } = useTranslation();
  return (
    <div
      id='sinag-footer'
      className='relative bg-black text-white py-10 px-6 md:pl-[7em]'
      style={{
        zIndex: 0,
      }}
    >
      {/* Fondo del footer utilizando un pseudo-elemento con ID específico */}
      <style>{`
        #sinag-footer::before {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          left: 0;
          background-image: url(${bgFooter});
          background-repeat: repeat;
          background-size: 150px;
          filter: grayscale(100%);
          opacity: 0.05;
          z-index: -1;
          pointer-events: none;
        }
      `}</style>

      {/* Contenido del footer */}
      <div className='grid grid-cols-1 md:grid-cols-4 gap-8'>
        <div className='flex flex-col items-center md:items-start text-center md:text-left'>
          <div className='relative'>
            <img
              src={SINAGLogo}
              alt='SINAG logo'
              className='mb-2 border-b border-white'
            />
          </div>
          {/* Contenedor ajustado para los íconos */}
          <div className='flex mt-4 space-x-4 justify-center md:justify-start md:ml-[-1.6em]'>
            <a
              href='https://www.linkedin.com/company/sinagtech/'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Ir al LinkedIn de SINAG'
            >
              <img
                src={Linkedin}
                alt='Linkedin de SINAG'
                className='w-16 h-16 p-2 hover:scale-105 transition-transform duration-100'
              />
            </a>
            <a
              href='https://www.instagram.com/sinagtech'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Ir al Instagram de SINAG'
            >
              <img
                src={Instagram}
                alt='Instagram de SINAG'
                className='w-16 h-16 p-2 hover:scale-105 transition-transform duration-100'
              />
            </a>
            <a
              href='https://www.facebook.com/sinagtech'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Ir al Facebook de SINAG'
            >
              <img
                src={Facebook}
                alt='Facebook de SINAG'
                className='w-16 h-16 p-2 hover:scale-105 transition-transform duration-100'
              />
            </a>
          </div>
        </div>

        <div>
          <h2 className='text-xl font-bold mb-4 text-center md:text-left'>{t('Home')}</h2>
          <ul className='space-y-2 text-gray-400 text-center md:text-left'>
            <li>
              <Link to='/sinag-sobre-nosotros' className='hover:cursor-pointer hover:text-white'>
                Sinag
              </Link>
            </li>
            <li>
              <Link to='/sinag-plan360' className='hover:cursor-pointer hover:text-white'>
                Plan 360
              </Link>
            </li>
            <li>
              <a href='#contactForm' className='hover:cursor-pointer hover:text-white'>
                Blog
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className='text-xl font-bold mb-4 text-center md:text-left'>{t('Services')}</h2>
          <ul className='space-y-2 text-gray-400 text-center md:text-left'>
            <li>
              <Link to='/sinag-desarrollo-web' className='hover:cursor-pointer hover:text-white'>
                {t('Web Development')}
              </Link>
            </li>
            <li>
              <Link to='/sinag-desarrollo-ecommerce' className='hover:cursor-pointer hover:text-white'>
                {t('Ecommerce Development')}
              </Link>
            </li>
            <li>
              <Link to='/sinag-desarrollo-aplicaciones' className='hover:cursor-pointer hover:text-white'>
                {t('Application Development')}
              </Link>
            </li>
            <li>
              <Link to='/sinag-desarrollo-software' className='hover:cursor-pointer hover:text-white'>
                {t('Sofware Development')}
              </Link>
            </li>
            <li>
              <Link to='/sinag-marketing-digital' className='hover:cursor-pointer hover:text-white'>
                {t('Marketing')}
              </Link>
            </li>
          </ul>
        </div>

        <div className='flex flex-col items-center md:items-start space-y-2 text-center md:text-left'>
          <h2 className='text-xl font-bold mb-4'>{t('Contact')}</h2>
          <a
            href='tel:+54 9 2342-446365'
            className='text-gray-400 hover:cursor-pointer hover:text-white'
          >
            +54 9 2342-446365
          </a>
          <a
            href='mailto:empezar@sinag.online'
            className='text-gray-400 hover:cursor-pointer hover:text-white'
          >
            empezar@sinag.online
          </a>
        </div>
      </div>

      <div className='text-center mt-20'>
        <p className='text-gray-400 text-xl font-light'>
          Copyright 2024 © SINAG
        </p>
      </div>
    </div>
  );
}
