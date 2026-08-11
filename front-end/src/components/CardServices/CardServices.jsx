import { Link } from 'react-router-dom';
import { services } from './services';
import { useTranslation } from 'react-i18next';

export default function CardServices() {
  const { t } = useTranslation();

  return (
    <section id='services' className='bg-white py-10' aria-labelledby='services-title'>
      <div className='sr-only' id='services-title'>{t('Our Services')}</div>

      {/* Primer grupo: 3 tarjetas */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-[90%] mx-auto'>
        {services.slice(0, 3).map((service) => (
          <article
            key={service.id}
            className='flex flex-col bg-black text-white overflow-hidden shadow-lg shadow-black transform transition-all duration-300 hover:scale-105 hover:shadow-[0px_20px_30px_rgba(0,0,0,0.7)]'
            style={{ height: '500px' }}
            aria-labelledby={`service-title-${service.id}`}
          >
            {/* Imagen */}
            <img
              src={service.image}
              alt={t(service.alt)}
              loading='lazy'
              className='w-full h-1/2 object-cover object-center'
            />

            {/* Contenido */}
            <div className='flex flex-col justify-between p-6 h-1/2'>
              <h3
                id={`service-title-${service.id}`}
                className='text-xl font-bold mb-2 text-center'
              >
                {t(service.titleKey)}
              </h3>
              <p className='text-sm flex-grow mt-3 text-center'>
                {t(service.descriptionKey)}
              </p>
              <Link
                to={service.link}
                className='relative text-center self-center text-white after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-white after:transition-all after:duration-300 hover:after:w-full'
              >
                {t('View more')}
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Segundo grupo: 2 tarjetas, centradas */}
      <div className='flex flex-col sm:flex-row justify-center gap-6 mt-10 w-[90%] mx-auto'>
        {services.slice(3, 5).map((service) => (
          <article
            key={service.id}
            className='h-[500px] w-full sm:w-[30%] flex flex-col bg-black text-white overflow-hidden shadow-lg shadow-black transform transition-all duration-300 hover:scale-105 hover:shadow-[0px_20px_30px_rgba(0,0,0,0.7)]'
            aria-labelledby={`service-title-${service.id}`}
          >
            <img
              src={service.image}
              alt={t(service.alt)}
              loading='lazy'
              className='w-full h-1/2 object-cover object-center'
            />

            <div className='flex flex-col justify-between p-6 h-1/2'>
              <h3
                id={`service-title-${service.id}`}
                className='text-xl font-bold mb-2 text-center'
              >
                {t(service.titleKey)}
              </h3>
              <p className='text-sm flex-grow mt-3 text-center'>
                {t(service.descriptionKey)}
              </p>
              <Link
                to={service.link}
                className='relative text-center self-center text-white after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-white after:transition-all after:duration-300 hover:after:w-full'
              >
                {t('View more')}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
