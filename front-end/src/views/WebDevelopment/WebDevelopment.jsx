import { useTranslation } from 'react-i18next';
import Accordion from '@/components/Accordion/Accordion';
import Arrow from '@/components/Arrow/Arrow';
import AdvantagesSection from '@/components/AdvantagesSection/AdvantagesSection';
// import CustomerSatisfaction from '@/components/CustomerSatisfaction/CustomerSatisfaction';
// import FeaturedProjects from '@/components/FeaturedProjects/FeaturedProjects';
import ServicesSection from '@/components/ServicesSection/ServicesSection';
import NavBar from '@/components/NavBar/NavBar';
import WorkProcessesSection from '@/components/WorkProcessesSection/WorkProcessesSection';
import imgDevelopment from '@/img/Development-ilustracion.svg';


export default function WebDevelopment() {
  const { t } = useTranslation();

  return (
    <>
      <div className='relative min-h-[35vh] md:min-h-[70vh] lg:min-h-[35vh]'>
        {/* Imagen de fondo */}
        <img
          src='https://res.cloudinary.com/dspojyokv/image/upload/f_auto,q_auto/desarrollowebfondo_kwtaww.jpg'
          alt='Fondo Desarrollo Web con estilo moderno y profesional en SINAG'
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
          <h1 className='text-center text-2xl md:text-4xl font-medium leading-relaxed border-b-8 border-[#f7ea21] whitespace-pre-wrap mt-8 sm:mt-0'>
            {t('WEB DEVELOPMENT', { ns: 'webDevelopment' })} <br />
            <strong className='text-black'>{t('HIGH PERFORMANCE', { ns: 'webDevelopment' })}</strong>
          </h1>
          <span className='block mt-2 mb-12 text-2xl text-center'>
            {t('WITH REACT, NODE.JS AND VITE', { ns: 'webDevelopment' })}
          </span>
          <p className='px-2 text-center text-base md:text-xl py-8 sm:py-15 max-w-4xl italic'>
            {t('We create fast, scalable and customized web solutions to', { ns: 'webDevelopment' })}{' '}
            <br className='hidden md:block' />
            {t('boost your online business.', { ns: 'webDevelopment' })}
          </p>
          <button
            onClick={() => {
              const el = document.getElementById('web-development');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className='mb-5 sm:mb-16 inline-flex justify-center items-center'
            aria-label='Ir al área de desarrollo web de SINAG'
          >
            <Arrow color='black' />
          </button>
        </section>
      </div>

      <section id='web-development' className='mt-20 mb-20 w-full md:w-4/5 mx-auto flex flex-col md:flex-row items-stretch text-left gap-12'>
        <div className='w-full md:w-1/2 flex flex-col justify-center text-center md:text-left px-4 md:px-0'>
          <h2 className='text-3xl font-bold'>
            {t('We transform ideas into Web Applications', { ns: 'webDevelopment' })}
            <strong className='text-[#f7ea21]'> {t('HIGH IMPACT', { ns: 'webDevelopment' })}</strong>
          </h2>
          <p className='text-xl mt-4'>
            {t('At SINAG, we develop digital solutions designed to drive the success of your business. With our expertise in cutting-edge technologies such as React, Node.js and Vite, we create web applications that are fast, secure and perfectly fast, secure and perfectly tailored to your needs.', { ns: 'webDevelopment' })}
          </p>
          <p className='text-xl mt-4'>
            {t('From dynamic interfaces that captivate your users, to robust backends that ensure flawless performance, we specialize in turning your goals into digital realities.', { ns: 'webDevelopment' })}
          </p>
          <p className='text-xl mt-4'>
            {t('Our customized approach ensures that each project is unique, efficient and scalable, offering you tools that make a difference.', { ns: 'webDevelopment' })}
          </p>
        </div>

        <div className='md:w-1/2 flex justify-center items-center mt-8 md:mt-0'>
          <img src={imgDevelopment} alt='Desarrollo web' />
        </div>
      </section>

      <AdvantagesSection 
        title={t('WHY CHOOSE OUR WEB DEVELOPMENT SOLUTIONS?', { ns: 'webDevelopment' })}
        namespace='webDevelopment'
      />

      <ServicesSection namespace='webDevelopment' />

      <WorkProcessesSection namespace='webDevelopment' />

      {/* <FeaturedProjects namespace='webDevelopment' />

      <CustomerSatisfaction namespace='webDevelopment' /> */}

      <div className='pt-40 pb-16 bg-gradient-to-b from-white to-[#f7ea21]'>
        <Accordion namespace='webDevelopment' />
        <div className='flex flex-col items-center justify-center mt-16 sm:mb-20'>
          {/* Texto responsivo */}
          <p className='text-lg sm:text-xl text-center px-5'>
            {t('READY TO TAKE YOUR ONLINE PRESENCE TO THE NEXT LEVEL?', { ns: 'webDevelopment' })}
          </p>
          {/* Título responsivo */}
          <h2 className='text-2xl sm:text-3xl text-center font-bold leading-relaxed mt-4 mb-6 sm:mb-8 p-6'>
            {t('CONTACT US TODAY FOR A FREE CONSULTATION.', { ns: 'webDevelopment' })}
          </h2>
          {/* Botón responsivo */}
          <a
            href='mailto:empezar@sinag.online'
            className='relative inline-flex justify-center items-center text-base sm:text-lg px-12 py-4 sm:px-16 sm:py-6 font-medium group bg-[#f7ea21]'
          >
            <span className='absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-black group-hover:-translate-x-0 group-hover:-translate-y-0'></span>
            <span className='absolute inset-0 w-full h-full bg-[#f7ea21] border-2 border-black group-hover:bg-black'></span>
            <span className='relative flex items-center justify-center w-full h-full text-black group-hover:text-white'>
              {t('REQUEST A FREE CONSULTATION', { ns: 'webDevelopment' })}
            </span>
          </a>
        </div>
      </div>
    </>
  );
}
