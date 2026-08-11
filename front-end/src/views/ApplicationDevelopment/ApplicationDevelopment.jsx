import { useTranslation } from 'react-i18next';
import Accordion from '@/components/Accordion/Accordion';
import Arrow from '@/components/Arrow/Arrow';
import AdvantagesSection from '@/components/AdvantagesSection/AdvantagesSection';
// import CustomerSatisfaction from '@/components/CustomerSatisfaction/CustomerSatisfaction';
import ServicesSection from '@/components/ServicesSection/ServicesSection.jsx';
import NavBar from '@/components/NavBar/NavBar';
import WorkProcessesSection from '@/components/WorkProcessesSection/WorkProcessesSection';
// import FeaturedProjects from '@/components/FeaturedProjects/FeaturedProjects';
import imgAplication from '@/img/AppMobileMarketingilustracion.svg';

export default function ApplicationDevelopment() {
  const { t } = useTranslation();

  return (
    <>
      <div className='relative min-h-[35vh] md:min-h-[70vh] lg:min-h-[35vh]'>
      <img
          src='https://res.cloudinary.com/dspojyokv/image/upload/f_auto,q_auto/app-fondo_bynh7f.jpg'
          alt='Fondo Desarrollo de Aplicaciones con estilo moderno y profesional en SINAG'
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
        <section className='flex flex-col relative items-center justify-center my-16'>
          <h1 className='text-center text-2xl md:text-4xl font-bold leading-relaxed border-b-8 border-[#f7ea21] whitespace-pre-wrap mt-8 sm:mt-0'>
            {t('WE BRING YOUR IDEAS TO YOUR', { ns: 'applicationDevelopment' })}{' '}
            {'\n'}
            {t('YOUR CUSTOMERS\' POCKETS', { ns: 'applicationDevelopment' })}
          </h1>
          <p className='text-center text-base md:text-xl py-5 sm:py-14 max-w-4xl italic'>
            {t('We develop native and cross-platform applications for iPhone,', { ns: 'applicationDevelopment' })}{' '}
            <br className='hidden md:block' />
            {t('Android and more, with a focus on innovation and performance.', { ns: 'applicationDevelopment' })}
          </p>
          <button
            onClick={() => {
              const el = document.getElementById('application');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className='mb-6 sm:mb-10 inline-flex justify-center items-center'
            aria-label='Ir al área de aplicaciones de SINAG'
          >
            <Arrow color='black' />
          </button>
        </section>
      </div>

      <section className='mt-5 mb-20 w-full md:w-4/5 mx-auto flex flex-col md:flex-row items-stretch text-left'>
        {/* Contenedor del texto */}
        <div id='application' className='w-full md:w-1/2 flex flex-col justify-center text-center md:text-left px-4 md:px-0'>
          <h2 className='text-3xl font-bold'>
            {t('We develop applications that', { ns: 'applicationDevelopment' })}{' '} <br />
            <strong className='text-[#f7ea21]'>{t('BOOST YOUR BUSINESS', { ns: 'applicationDevelopment' })}</strong>
          </h2>
          <p className='text-xl mt-4'>
            {t('At SINAG, we transform your ideas into high-impact mobile applications that connect with your users wherever they are.', { ns: 'applicationDevelopment' })}
          </p>
          <p className='text-xl mt-4'>
            {t('We specialize in developing native applications for iOS and Android, as well as cross-platform solutions that combine efficiency, attractive design and cutting-edge technology.', { ns: 'applicationDevelopment' })}
          </p>
        </div>

        <div className='md:w-1/2 flex justify-center items-center mt-8 md:mt-0'>
          <img src={imgAplication} alt='Desarrollo web' />
        </div>
      </section>

      <AdvantagesSection 
        namespace='applicationDevelopment'
        title={t('WHY CHOOSE OUR APLICATIONS?', { ns: 'applicationDevelopment' })}
      />

      <ServicesSection namespace='applicationDevelopment' />

      <WorkProcessesSection namespace='applicationDevelopment' />

      {/* <FeaturedProjects namespace='applicationDevelopment' /> */}

      {/* <CustomerSatisfaction namespace='applicationDevelopment' /> */}

      <div className='pt-40 pb-16 bg-gradient-to-b from-white to-[#f7ea21]'>
        <Accordion namespace='applicationDevelopment' />
        <div className='flex flex-col items-center justify-center mt-16 sm:mb-20'>
          {/* Texto responsivo */}
          <p className='text-lg sm:text-xl text-center'>
            {t('READY TO DEVELOP AN APP THAT MAKES A DIFFERENCE?', { ns: 'applicationDevelopment' })}
          </p>
          {/* Título responsivo */}
          <h2 className='text-2xl sm:text-3xl text-center font-bold leading-relaxed mt-4 mb-6 sm:mb-8 p-6'>
            {t('WITH SINAG, YOUR IDEAS COME TO LIFE', { ns: 'applicationDevelopment' })}
          </h2>
          {/* Botón responsivo */}
          <a
            href='mailto:empezar@sinag.online'
            className='relative inline-flex justify-center items-center text-base sm:text-lg px-12 py-4 sm:px-16 sm:py-6 font-medium group bg-[#f7ea21]'
          >
            <span className='absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-black group-hover:-translate-x-0 group-hover:-translate-y-0'></span>
            <span className='absolute inset-0 w-full h-full bg-[#f7ea21] border-2 border-black group-hover:bg-black'></span>
            <span className='relative flex items-center justify-center w-full h-full text-black group-hover:text-white'>
              {t('REQUEST A FREE CONSULTATION', { ns: 'applicationDevelopment' })}
            </span>
          </a>
        </div>
      </div>
    </>
  );
}
