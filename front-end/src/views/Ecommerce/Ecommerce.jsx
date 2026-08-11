import { useTranslation } from 'react-i18next';
import NavBar from '@/components/NavBar/NavBar';
import Accordion from '@/components/Accordion/Accordion';
import Arrow from '@/components/Arrow/Arrow';
import AdvantagesSection from '@/components/AdvantagesSection/AdvantagesSection';
import ServicesSection from '@/components/ServicesSection/ServicesSection';
// import FeaturedProjects from '@/components/FeaturedProjects/FeaturedProjects';
import WorkProcessesSection from '@/components/WorkProcessesSection/WorkProcessesSection';
// import CustomerSatisfaction from '@/components/CustomerSatisfaction/CustomerSatisfaction';
import imgEcommerce from '@/img/ecommerce-ilustracion.svg';

export default function Ecommerce() {
  const { t } = useTranslation();

  return (
    <>
      <div className='relative min-h-[35vh] md:min-h-[70vh] lg:min-h-[35vh]'>
        {/* Imagen de fondo */}
        <img
          src='https://res.cloudinary.com/dspojyokv/image/upload/f_auto,q_auto/ecommerce-fondo_aj3try.jpg'
          alt='Fondo principal de ecommerce con estilo moderno y profesional en SINAG'
          className='absolute inset-0 w-full h-full object-cover'
          width={1200}
          height={800}
          loading='lazy'
          fetchPriority='high'
        />
        <div
          className='absolute inset-0 w-full h-full bg-cover bg-center'
          style={{
            backgroundImage: 'url()',
          }}
        ></div>

        {/* NavBar */}
        <div className='relative z-20'>
          <NavBar />
        </div>

        <section className='flex flex-col relative items-center justify-center my-16'>
          <h1 className='text-center text-2xl md:text-4xl font-medium leading-relaxed border-b-8 border-[#f7ea21] whitespace-pre-wrap mt-8 sm:mt-0'>
            {t('WE BUILD', { ns: 'ecommerce' })} <br />
            <strong className='text-black'>
              {t('ONLINE STORES THAT ', { ns: 'ecommerce' })}{' '}
            </strong>{' '}
            <br />
            {t('CONQUER THE MARKET', { ns: 'ecommerce' })}
          </h1>
          <p className='px-2 text-center text-base md:text-xl py-8 sm:py-15 max-w-4xl italic'>
            {t('Fast, scalable e-commerce platforms designed', {
              ns: 'ecommerce',
            })}{' '}
            <br className='hidden md:block' />
            {t('to maximize your sales.', { ns: 'ecommerce' })}
          </p>
          <button
            onClick={() => {
              const el = document.getElementById('ecommerce');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className='mb-5 sm:mb-16 inline-flex justify-cente text-center'
            aria-label='Ir al área de comercio electrónico de SINAG'
          >
            <Arrow color='black' />
          </button>
        </section>
      </div>

      <section className='mt-20 mb-20 w-full md:w-4/5 mx-auto flex flex-col md:flex-row items-stretch text-left gap-12'>
        <div
          id='ecommerce'
          className='w-full md:w-1/2 flex flex-col justify-center text-center md:text-left px-4 md:px-0'
        >
          <h2 className='text-3xl font-bold'>
            {t('Sell more with Online Stores that', { ns: 'ecommerce' })} <br />
            <strong className='text-[#f7ea21]'>
              {t('MAKE THE DIFFERENCE', { ns: 'ecommerce' })}
            </strong>
          </h2>
          <p className='text-xl mt-4'>
            {t(
              'At SINAG, we create digital shopping experiences that connect with your customers and transform your online store into a sales engine.',
              { ns: 'ecommerce' }
            )}
          </p>
          <p className='text-xl mt-4'>
            {t(
              'With leading technologies such as React, Node.js and Shopify, we offer customized, efficient solutions ready to grow with your business.',
              { ns: 'ecommerce' }
            )}
          </p>
        </div>

        <div className='md:w-1/2 flex justify-center items-center mt-8 md:mt-0'>
          <img src={imgEcommerce} alt='Ilustración representativa de comercio electrónico para SINAG' />
        </div>
      </section>

      <AdvantagesSection
        namespace='ecommerce'
        title={t('WHY CHOOSE OUR E-COMMERCE SOLUTIONS?', { ns: 'ecommerce' })}
      />

      <ServicesSection namespace='ecommerce' />

      <WorkProcessesSection namespace='ecommerce' />

      {/* <FeaturedProjects namespace='ecommerce' /> */}

      {/* <CustomerSatisfaction namespace='ecommerce' /> */}

      <div className='pt-40 pb-16 bg-gradient-to-b from-white to-[#f7ea21]'>
        <Accordion namespace='ecommerce' />
        <div className='flex flex-col items-center justify-center mt-16 sm:mb-20'>
          {/* Texto responsivo */}
          <p className='text-lg sm:text-xl text-center'>
            {t('READY TO REVOLUTIONIZE YOUR E-COMMERCE?', { ns: 'ecommerce' })}
          </p>
          {/* Título responsivo */}
          <h2 className='text-2xl sm:text-3xl text-center font-bold leading-relaxed mt-4 mb-6 sm:mb-8 p-6'>
            {t('TALK TO US ABOUT HOW WE CAN HELP YOU FURTHER.', {
              ns: 'ecommerce',
            })}
          </h2>
          {/* Botón responsivo */}
          <a
            href='mailto:empezar@sinag.online'
            className='relative inline-flex justify-center items-center text-base sm:text-lg px-12 py-4 sm:px-16 sm:py-6 font-medium group bg-[#f7ea21]'
          >
            <span className='absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-black group-hover:-translate-x-0 group-hover:-translate-y-0'></span>
            <span className='absolute inset-0 w-full h-full bg-[#f7ea21] border-2 border-black group-hover:bg-black'></span>
            <span className='relative flex items-center justify-center w-full h-full text-black group-hover:text-white'>
              {t('REQUEST A FREE CONSULTATION', { ns: 'ecommerce' })}
            </span>
          </a>
        </div>
      </div>
    </>
  );
}
