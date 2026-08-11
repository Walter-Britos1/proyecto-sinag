import { useTranslation } from 'react-i18next';
import Arrow from '@/components/Arrow/Arrow';
import AdvantagesSection from '@/components/AdvantagesSection/AdvantagesSection';
import ServicesSection from '@/components/ServicesSection/ServicesSection';
import WorkProcessesSection from '@/components/WorkProcessesSection/WorkProcessesSection';
// import FeaturedProjects from '@/components/FeaturedProjects/FeaturedProjects';
// import CustomerSatisfaction from '@/components/CustomerSatisfaction/CustomerSatisfaction';
import Accordion from '@/components/Accordion/Accordion';
import NavBar from '@/components/NavBar/NavBar';
import imgSoftware from '@/img/softwareIlustracion.svg';

export default function SoftwareDevelopment() {
  const { t } = useTranslation();

  return (
    <>
      <div className='relative min-h-[35vh] md:min-h-[70vh] lg:min-h-[35vh]'>
        {/* Imagen de fondo */}
        <img
          src='https://res.cloudinary.com/dspojyokv/image/upload/f_auto,q_auto/fondo-software_bdrcd8.jpg'
          alt='Fondo moderno y profesional relacionado con desarrollo de software en SINAG'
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
        <section className='flex flex-col relative items-center justify-center my-16 px-6'>
          <h1 className='text-center text-2xl md:text-4xl font-medium leading-relaxed border-b-8 border-[#f7ea21] whitespace-pre-wrap mt-8 sm:mt-0'>
            {t('SMART SOLUTIONS TO ', { ns: 'softwareDevelopment' })} <br />
            <strong className='text-black'>
              {t('BOOST YOUR BUSINESS', { ns: 'softwareDevelopment' })}{' '}
            </strong>
          </h1>
          <p className='px-2 text-center text-base md:text-xl py-8 sm:py-15 max-w-4xl italic'>
            {t('We develop custom software, systems and apps', {
              ns: 'softwareDevelopment',
            })}{' '}
            <br className='hidden md:block' />
            {t(
              'that optimize processes, increase efficiency and accelerate the',
              { ns: 'softwareDevelopment' }
            )}{' '}
            <br className='hidden md:block' />
            {t('growth of your company.', { ns: 'softwareDevelopment' })}
          </p>
          <button
            onClick={() => {
              const el = document.getElementById('software');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className='mb-5 sm:mb-16 inline-flex justify-center items-center'
            aria-label='Ir al área de software de SINAG'
          >
            <Arrow color='black' />
          </button>
        </section>
      </div>

      <section className='mt-20 mb-20 w-full md:w-4/5 mx-auto flex flex-col md:flex-row items-stretch text-left gap-12'>
        <div
          id='software'
          className='w-full md:w-1/2 flex flex-col justify-center text-center md:text-left px-4 md:px-0'
        >
          <h2 className='text-3xl font-bold'>
            <strong className='text-[#f7ea21]'>
              {t('WE PROVIDE CUSTOM SOLUTIONS', { ns: 'softwareDevelopment' })}{' '}
              <br />
            </strong>
            {t('for your projects.', { ns: 'softwareDevelopment' })}
          </h2>
          <p className='text-xl mt-4'>
            {t(
              'At SINAG, we design and develop customized technological solutions that adapt to the unique needs of your business.',
              { ns: 'softwareDevelopment' }
            )}
          </p>
          <p className='text-xl mt-4'>
            {t(
              "From operations management software to integrated systems and innovative apps, we're here to help you achieve your goals.",
              { ns: 'softwareDevelopment' }
            )}
          </p>
        </div>

        <div className='md:w-1/2 flex justify-center items-center mt-8 md:mt-0'>
          <img src={imgSoftware} alt='Ecommerce' />
        </div>
      </section>

      <AdvantagesSection
        namespace='softwareDevelopment'
        title={t('WHY CHOOSE OUR SOLUTIONS?', { ns: 'softwareDevelopment' })}
      />

      <ServicesSection namespace='softwareDevelopment' />

      <WorkProcessesSection namespace='softwareDevelopment' />

      {/* <FeaturedProjects namespace='softwareDevelopment' />

      <CustomerSatisfaction namespace='softwareDevelopment' /> */}

      <div className='pt-40 pb-16 bg-gradient-to-b from-white to-[#f7ea21]'>
        <Accordion namespace='softwareDevelopment' />
        <div className='flex flex-col items-center justify-center mt-16 sm:mb-20'>
          {/* Texto responsivo */}
          <p className='text-lg sm:text-xl text-center px-5'>
            {t(
              'ARE YOU READY TO TRANSFORM YOUR BUSINESS WITH CUSTOMIZED TECHNOLOGY SOLUTIONS?',
              { ns: 'softwareDevelopment' }
            )}
          </p>
          {/* Título responsivo */}
          <h2 className='text-2xl sm:text-3xl text-center font-bold leading-relaxed mt-4 mb-6 sm:mb-8 p-6'>
            {t('WORK WITH US!', { ns: 'softwareDevelopment' })}
          </h2>
          {/* Botón responsivo */}
          <a
            href='mailto:empezar@sinag.online'
            className='relative inline-flex justify-center items-center text-base sm:text-lg px-12 py-4 sm:px-16 sm:py-6 font-medium group bg-[#f7ea21]'
          >
            <span className='absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-black group-hover:-translate-x-0 group-hover:-translate-y-0'></span>
            <span className='absolute inset-0 w-full h-full bg-[#f7ea21] border-2 border-black group-hover:bg-black'></span>
            <span className='relative flex items-center justify-center w-full h-full text-black group-hover:text-white'>
              {t('REQUEST A FREE CONSULTATION', { ns: 'softwareDevelopment' })}
            </span>
          </a>
        </div>
      </div>
    </>
  );
}
