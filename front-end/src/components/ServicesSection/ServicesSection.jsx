import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function ServicesSection({ namespace }) {
  const { t } = useTranslation(namespace);

  const services = t('srv.services', { returnObjects: true });

  return (
    <section>
      <div className='flex flex-col items-center justify-center pt-10'>
        <h2 className='text-center text-4xl text-white py-8 px-28 font-bold bg-black'>
          {t('OUR SERVICES', { ns: 'webDevelopment' })}
        </h2>
      </div>

      <div className='bg-white py-16'>
        <section className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-[90%] mx-auto'>
          {services.slice(0, 3).map((service) => (
            <article
              key={service.id}
              className='flex flex-col bg-white text-black overflow-hidden shadow-lg shadow-black transform transition-all duration-300 hover:scale-105 hover:shadow-[0px_20px_30px_rgba(0,0,0,0.7)]'
            >
              <div className='flex flex-col p-10 h-full'>
                <div className='flex-grow'>
                  <h3 className='text-2xl font-bold mb-2 text-center border-b-4 border-black'>
                    {service.title}
                  </h3>
                  <p className='text-xl mt-3 text-center'>
                    {service.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className='flex flex-col sm:flex-row justify-center gap-6 mt-10 w-[90%] mx-auto'>
          {services.slice(3, 5).map((service) => (
            <article
              key={service.id}
              className='w-full sm:w-[30%] flex flex-col bg-white text-black overflow-hidden shadow-lg shadow-black transform transition-all duration-300 hover:scale-105 hover:shadow-[0px_20px_30px_rgba(0,0,0,0.7)]'
            >
              <div className='flex flex-col p-10 h-full'>
                <div className='flex-grow'>
                  <h3 className='text-2xl font-bold mb-2 text-center border-b-4 border-black'>
                    {service.title}
                  </h3>
                  <p className='text-xl mt-3 text-center'>
                    {service.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </section>

        <div className='flex justify-center w-full mt-16'>
          <Link
            to={'/sinag-contacto'}
            className='text-2xl font-bold relative text-center text-black after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[4px] after:bg-black after:transition-all after:duration-300 hover:after:w-full'
          >
            {t('REQUEST MORE INFO', { ns: 'webDevelopment' })} &gt;
          </Link>
        </div>
      </div>
    </section>
  );
}
