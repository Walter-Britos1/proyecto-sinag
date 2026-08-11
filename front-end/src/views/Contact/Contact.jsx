import ContactForm from '@/components/ContactForm/ContactForm';
import NavBar from '@/components/NavBar/NavBar';
import Arrow from '@/components/Arrow/Arrow';
import Accordion from '@/components/Accordion/Accordion';
import imgTel from '@/img/telefono-icon.svg';
import imgEmail from '@/img/correo-contacto.svg';
import imgLocation from '@/img/ubicacion-contacto.svg';
import imgFace from '@/img/faceContacto.svg';
import imgInsta from '@/img/InstaContacto.svg';
import imgLinkedIn from '@/img/LinkedinContacto.svg';
import { useTranslation } from 'react-i18next';

export default function Contact() {
  const { t } = useTranslation();

  return (
    <>
      <div className='relative min-h-[35vh] md:min-h-[70vh] lg:min-h-[35vh]'>
        <img
          src='https://res.cloudinary.com/dspojyokv/image/upload/f_auto,q_auto/fondo-teclado_fq3ism.jpg'
          alt='Fondo de teclado con temática de contacto de SINAG'
          className='absolute inset-0 w-full h-full object-cover'
          width={1200}
          height={800}
          loading='lazy'
          fetchPriority='high'
        />

        <div className='relative z-20'>
          <NavBar />
        </div>

        <section className='flex flex-col relative items-center justify-center my-16'>
          <h1 className='text-center text-2xl md:text-4xl font-medium leading-[2] sm:leading-[3] whitespace-pre-wrap mt-8 sm:mt-0'>
            {t('READY TO TAKE', { ns: 'contact' })} <br />
            <span className='border-b-8 border-[#f7ea21] inline-block pb-1 sm:pb-2'>
              {t('YOUR BUSINESS', { ns: 'contact' })}
            </span>{' '}
            {t('TO', { ns: 'contact' })} <br />
            <strong className='text-black'>
              {t('THE NEXT LEVEL', { ns: 'contact' })}
            </strong>
          </h1>

          <p className='px-2 mx-5 text-center text-base md:text-xl py-8 sm:py-15 max-w-4xl italic leading-loose md:leading-relaxed'>
            {t('Contact us today and find out how we can help you', { ns: 'contact' })}
            <br className='hidden md:block' />
            {t('transform your ideas into results', { ns: 'contact' })}
          </p>

          <button
            onClick={() => {
              const el = document.getElementById('contacto');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className='mb-5 sm:mb-16 inline-flex justify-center items-center'
            aria-label='Ir al área de contacto de SINAG'
          >
            <Arrow color='black' />
          </button>
        </section>
      </div>

      <section id='contacto' className='text-center py-16'>
        <h2 className='text-3xl font-bold'>
          {t('WE ARE HERE TO LISTEN TO YOU', { ns: 'contact' })}
        </h2>
        <p className='text-xl mt-2 mx-5 text-center'>
          {t('You can communicate with us through the following channels', { ns: 'contact' })}
        </p>

        <div className='flex flex-wrap justify-center gap-12 py-10'>
          <div className='flex flex-col items-center text-center w-80 h-[330px]'>
            <div className='flex flex-col items-center flex-grow'>
              <div className='flex items-center justify-center bg-[#f7ea21] rounded-full w-24 h-24'>
                <img src={imgTel} alt='Ícono de teléfono de SINAG' loading='lazy' className='w-14 h-14' />
              </div>
              <p className='text-xl font-bold mt-4'>
                {t('TELEPHONE', { ns: 'contact' })}
              </p>
              <p className='text-xl'>2342-446365</p>
            </div>
            <a
              href='tel:+542342-446365'
              className='relative inline-flex justify-center items-center w-full py-3 font-bold group overflow-hidden border border-black bg-white text-black transition-all duration-300'
            >
              <span className='absolute inset-0 w-full h-full transition-transform duration-300 ease-out transform translate-x-[-100%] bg-black group-hover:translate-x-0'></span>
              <span className='relative group-hover:text-white transition-all duration-300 flex items-center gap-2'>
                {t('Call Now', { ns: 'contact' })}
                <span className='transition-opacity duration-300 group-hover:opacity-0'>➜</span>
              </span>
            </a>
          </div>

          <div className='flex flex-col items-center text-center w-80 h-[330px]'>
            <div className='flex flex-col items-center flex-grow'>
              <div className='flex items-center justify-center bg-[#f7ea21] rounded-full w-24 h-24'>
                <img src={imgEmail} alt='Ícono de correo electrónico de SINAG' loading='lazy' className='w-14 h-14' />
              </div>
              <p className='text-xl font-bold mt-4'>
                {t('E-MAIL', { ns: 'contact' })}
              </p>
              <p className='text-xl'>INFO@SINAG.ONLINE</p>
            </div>
            <a
              href='mailto:info@sinag.online'
              className='relative inline-flex justify-center items-center w-full py-3 font-bold group overflow-hidden border border-black bg-white text-black transition-all duration-300'
            >
              <span className='absolute inset-0 w-full h-full transition-transform duration-300 ease-out transform translate-x-[-100%] bg-black group-hover:translate-x-0'></span>
              <span className='relative group-hover:text-white transition-all duration-300 flex items-center gap-2'>
                {t('Send an Email', { ns: 'contact' })}
                <span className='transition-opacity duration-300 group-hover:opacity-0'>➜</span>
              </span>
            </a>
          </div>

          <div className='flex flex-col items-center text-center w-80 h-[330px]'>
            <div className='flex flex-col items-center flex-grow'>
              <div className='flex items-center justify-center bg-[#f7ea21] rounded-full w-24 h-24'>
                <img src={imgLocation} alt='Ubicación física de SINAG en Buenos Aires' loading='lazy' className='w-14 h-14' />
              </div>
              <p className='text-xl font-bold mt-4'>
                {t('LOCATION', { ns: 'contact' })}
              </p>
              <p className='text-xl'>BUENOS AIRES, ARGENTINA</p>
            </div>
            <a
              href='https://www.google.com/maps/search/?api=1&query=BUENOS+AIRES,+ARGENTINA'
              target='_blank'
              rel='noopener noreferrer'
              className='relative inline-flex justify-center items-center w-full py-3 font-bold group overflow-hidden border border-black bg-white text-black transition-all duration-300'
            >
              <span className='absolute inset-0 w-full h-full transition-transform duration-300 ease-out transform translate-x-[-100%] bg-black group-hover:translate-x-0'></span>
              <span className='relative group-hover:text-white transition-all duration-300 flex items-center gap-2'>
                {t('View location on Google Maps', { ns: 'contact' })}
                <span className='transition-opacity duration-300 group-hover:opacity-0'>➜</span>
              </span>
            </a>
          </div>
        </div>

        <div className='bg-black text-white text-center py-3 mt-6 max-w-4xl mx-auto'>
          <p className='font-bold text-2xl'>
            {t('HOURS OF OPERATION', { ns: 'contact' })}
          </p>
          <p className='text-xl'>
            {t('MONDAY TO FRIDAY, 9:00 TO 18:00 HS', { ns: 'contact' })}
          </p>
        </div>
      </section>

      <div className='bg-[#f7ea21] py-12'>
        <ContactForm title={t('Write to us at', { ns: 'contact' })} />
      </div>

      <div className='py-12 bg-gray-200'>
        <Accordion namespace='contact' />
      </div>

      <div className='flex flex-col items-center text-center px-8 py-20 bg-gradient-to-b from-white to-[#f7ea21]'>
        <h2 className='text-4xl sm:text-5xl font-semibold mb-6'>
          {t('Follow us on Our Networks', { ns: 'contact' })}
        </h2>
        <p className='text-2xl text-gray-700 italic mb-10 max-w-2xl'>
          {t('Stay updated on our latest news, projects and', { ns: 'contact' })}
          {t('tips for growing in the digital world', { ns: 'contact' })}
        </p>
        <div className='flex space-x-12 text-4xl mb-16'>
          <a
            href='https://www.linkedin.com/company/sinagtech/'
            target='_blank'
            rel='noopener noreferrer'
          >
            <img
              src={imgLinkedIn}
              alt='Perfil de LinkedIn de SINAG'
              className='h-16 sm:h-20 transition-transform transform hover:scale-110'
            />
          </a>
          <a
            href='https://www.instagram.com/sinagtech'
            target='_blank'
            rel='noopener noreferrer'
          >
            <img
              src={imgInsta}
              alt='Perfil de Instagram de SINAG'
              className='h-16 sm:h-20 transition-transform transform hover:scale-110'
            />
          </a>
          <a
            href='https://www.facebook.com/sinagtech'
            target='_blank'
            rel='noopener noreferrer'
          >
            <img
              src={imgFace}
              alt='Página de Facebook de SINAG'
              className='h-16 sm:h-20 transition-transform transform hover:scale-110'
            />
          </a>
        </div>

        <h2 className='text-xl sm:text-2xl font-bold mb-6'>
          {t('READY TO GET STARTED?', { ns: 'contact' })}
        </h2>
        <p className='text-3xl sm:text-4xl font-extrabold mb-12 leading-tight'>
          {t("LET'S TAKE THE FIRST", { ns: 'contact' })} <br />
          {t('STEP TOGETHER!', { ns: 'contact' })}
        </p>

        <a
          href='mailto:empezar@sinag.online'
          className='relative inline-flex justify-center items-center text-lg sm:text-xl px-10 py-5 font-bold group'
        >
          <span className='absolute inset-0 w-full h-full transition-transform duration-200 ease-out transform translate-x-1 translate-y-1 bg-black group-hover:translate-x-0 group-hover:translate-y-0'></span>
          <span className='absolute inset-0 w-full h-full bg-[#f7ea21] border-2 border-black group-hover:bg-black'></span>
          <span className='relative text-black group-hover:text-white'>
            {t('CONTACT US NOW', { ns: 'contact' })} &gt;
          </span>
        </a>
      </div>
    </>
  );
}