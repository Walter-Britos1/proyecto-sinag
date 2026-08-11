import { useTranslation } from 'react-i18next';
import Accordion from '@/components/Accordion/Accordion';
import Arrow from '@/components/Arrow/Arrow';
import AdvantagesSection from '@/components/AdvantagesSection/AdvantagesSection';
// import CustomerSatisfaction from '@/components/CustomerSatisfaction/CustomerSatisfaction';
// import FeaturedProjects from '@/components/FeaturedProjects/FeaturedProjects';
import ServicesSection from '@/components/ServicesSection/ServicesSection';
import NavBar from '@/components/NavBar/NavBar';
import WorkProcessesSection from '@/components/WorkProcessesSection/WorkProcessesSection';
import imgMarketing from '@/img/marketingImg.svg';

export default function Marketing() {
  const { t } = useTranslation();

  return (
    <>
      <div className='relative min-h-[35vh] md:min-h-[70vh] lg:min-h-[35vh]'>
        {/* Imagen de fondo */}
        <img
          src='https://res.cloudinary.com/dspojyokv/image/upload/f_auto,q_auto/Fondomarketing_btdbf8.jpg'
          alt='Fondo Marketing digital con estilo moderno y profesional en SINAG'
          className='absolute inset-0 w-full h-full object-cover'
          width={1200}
          height={800}
          loading='lazy'
          fetchPriority='high'
        />

        {/* NavBar */}
        <div className='relative z-20'>
          <NavBar />
        </div>
        <section className='flex flex-col relative items-center justify-center my-16 px-5'>
          <h1 className='text-center text-2xl md:text-4xl leading-relaxed whitespace-pre-wrap mt-8 sm:mt-0'>
            {t('DIGITAL MARKETING THAT PROPELS', { ns: 'marketing' })}
            {'\n'}
            <strong className='border-[#f7ea21] border-b-8'>
              {t('YOUR BRAND TO THE WORLD', { ns: 'marketing' })}
            </strong>
          </h1>
          <p className='text-center text-base md:text-xl py-8 sm:py-10 max-w-4xl italic'>
            {t('Personalized strategies, multi-platform advertising', {
              ns: 'marketing',
            })}{' '}
            <br className='hidden md:block' />
            {t('and social media management to conquer global audiences.', {
              ns: 'marketing',
            })}
          </p>
          <button
            onClick={() => {
              const el = document.getElementById('marketing');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className='mb-6 sm:mb-20 inline-flex justify-center items-center'
            aria-label='Ir al área de marketing de SINAG'
            
          >
            <Arrow color='black' />
          </button>
        </section>
      </div>

      <section className='mt-16 mb-20 w-full md:w-4/5 mx-auto flex flex-col md:flex-row items-stretch text-left gap-12'>
        <div
          id='marketing'
          className='w-full md:w-1/2 flex flex-col justify-center text-center md:text-left px-4 md:px-0'
        >
          <h2 className='text-3xl font-bold'>
            <strong className='text-[#f7ea21]'>
              {t('MAXIMIZE YOUR ONLINE PRESENCE', { ns: 'marketing' })}{' '}
            </strong>{' '}
            <br />
            {t('with our services.', { ns: 'marketing' })}
          </h2>
          <p className='text-xl mt-4'>
            {t(
              'At SINAG, we revolutionize your digital presence with marketing campaigns designed to generate impact, increase sales and build a solid connection with your customers.',
              { ns: 'marketing' }
            )}
          </p>
          <p className='text-xl mt-4'>
            {t(
              'From Google advertising to worldwide network management, we are your strategic partners to succeed in the digital ecosystem.',
              { ns: 'marketing' }
            )}
          </p>
        </div>

        <div className='md:w-1/2 flex justify-center items-center mt-8 md:mt-0'>
          <img src={imgMarketing} alt='Marketing digital para SINAG' />
        </div>
      </section>

      <AdvantagesSection
        namespace='marketing'
        title={t('WHY CHOOSE OUR DIGITAL MARKETING?', { ns: 'marketing' })}
      />

      <ServicesSection namespace='marketing' />

      <WorkProcessesSection namespace='marketing' />

      {/* <FeaturedProjects namespace='marketing' />

      <CustomerSatisfaction namespace='marketing' /> */}

      <div className='pt-40 pb-16 bg-gradient-to-b from-white to-[#f7ea21]'>
        <Accordion namespace='marketing' />
        <div className='flex flex-col items-center justify-center mt-16 sm:mb-20'>
          {/* Texto responsivo */}
          <p className='text-lg sm:text-xl text-center px-5'>
            {t(
              'GROW YOUR BUSINESS WITH DIGITAL MARKETING STRATEGIES THAT GENERATE REAL RESULTS.',
              { ns: 'marketing' }
            )}
          </p>
          {/* Título responsivo */}
          <h2 className='text-2xl sm:text-3xl text-center font-bold leading-relaxed mt-4 mb-6 sm:mb-8 p-6'>
            {t('START TODAY!', { ns: 'marketing' })}
          </h2>
          {/* Botón responsivo */}
          <a
            href='mailto:empezar@sinag.online'
            className='relative inline-flex justify-center items-center text-base sm:text-lg px-12 py-4 sm:px-16 sm:py-6 font-medium group bg-[#f7ea21]'
          >
            <span className='absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-black group-hover:-translate-x-0 group-hover:-translate-y-0'></span>
            <span className='absolute inset-0 w-full h-full bg-[#f7ea21] border-2 border-black group-hover:bg-black'></span>
            <span className='relative flex items-center justify-center w-full h-full text-black group-hover:text-white'>
              {t('REQUEST A FREE CONSULTATION', { ns: 'marketing' })}
            </span>
          </a>
        </div>
      </div>
    </>
  );
}
