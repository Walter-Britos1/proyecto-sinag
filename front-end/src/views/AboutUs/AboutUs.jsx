import { useTranslation } from 'react-i18next';
import Arrow from '@/components/Arrow/Arrow';
import NavBar from '@/components/NavBar/NavBar';
import imgMision from '@/img/misión-compass-alt-.svg';
import imgVision from '@/img/visión-telescope-2.svg';
import imgCompromise from '@/img/compromiso-route-start.svg';
import ObjectivesSection from '@/components/ObjectivesSection/ObjectivesSection';
import Team from '@/components/Team/Team.jsx';
import styles from './AboutUs.module.css';
import imgFace from '@/img/faceContacto.svg';
import imgInsta from '@/img/InstaContacto.svg';
import imgLinkedIn from '@/img/LinkedinContacto.svg';

export default function AboutUs() {
  const { t } = useTranslation();

  return (
    <>
      <div className='relative w-full'>
        {/* Imagen de fondo que cubre exactamente el contenido */}
        <img
          src='https://res.cloudinary.com/dspojyokv/image/upload/f_auto,q_auto/nosotros-fondo_c7pmrq.jpg'
          alt='Fondo Sobre Nosotros con estilo moderno y profesional en SINAG'
          className='absolute inset-0 w-full h-full object-cover'
          width={1200}
          height={800}
          loading='lazy'
          fetchPriority='high'
        />

        {/* Contenido que define la altura */}
        <div className='relative z-20 text-center text-black pb-16 '>
          <NavBar />
          <h1 className='mt-28 md:mt-16 text-4xl font-extrabold'>
            {t('ABOUT US', { ns: 'aboutUs' })}
          </h1>
          <button
            onClick={() => {
              const el = document.getElementById('nosotros');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className='mt-3 mb-6 inline-flex justify-center items-center'
            aria-label='Ir al área de sobre nosotros de SINAG'
          >
            <Arrow color='black' />
          </button>
        </div>
      </div>

      <section className='mt-5 mb-20 w-full md:w-4/5 mx-auto flex flex-col md:flex-row items-stretch text-left'>
        {/* Contenedor del texto */}
        <div
          id='nosotros'
          className='w-full md:w-1/2 flex flex-col justify-center text-center md:text-left px-4 md:px-0'
        >
          <h2 className='text-3xl font-bold'>
            {t('Who We Are', { ns: 'aboutUs' })}
          </h2>
          <p className='text-xl mt-4'>
            {t('SINAG is a modern and growing digital consulting firm', {
              ns: 'aboutUs',
            })}
            {t(
              'founded with the passion to empower businesses through advanced digital marketing strategies',
              { ns: 'aboutUs' }
            )}
            {t('and tailor-made technological solutions', { ns: 'aboutUs' })}
          </p>
          <p className='text-xl mt-4'>
            {t('We are a team of experts working together to', {
              ns: 'aboutUs',
            })}
            {t('transform the way companies connect with their customers', {
              ns: 'aboutUs',
            })}
            {t(
              'From day one, our commitment has been simple yet powerful: to support you at every stage of your digital growth',
              { ns: 'aboutUs' }
            )}
          </p>
        </div>

        {/* Contenedor de la imagen */}
        <div className='md:w-1/2 flex justify-center items-center mt-8 md:mt-0'>
          <img
            src='https://res.cloudinary.com/drp50uz32/image/upload/f_auto,q_auto/Qui%C3%A9nesSomos_ht3s9r.jpg'
            alt='Quienes somos SINAG'
            loading='lazy'
            className='w-full max-w-md rounded-lg'
          />
        </div>
      </section>

      <Team />

      {/* Seccion 'Nuestra misión' */}
      <section className='bg-[#f7ee70] py-16'>
        <div className='bg-white w-[90%] p-4 md:p-8 rounded-lg shadow-lg relative mx-auto'>
          {/* Encabezado flotante centrado en móviles */}
          <div className='bg-white shadow-lg rounded-lg px-4 py-3 absolute -top-3 left-1/2 -translate-x-1/2 -translate-y-1/3 text-center w-[90%] md:w-auto md:text-left md:left-6 md:translate-x-0'>
            <h2 className='text-2xl md:text-3xl font-bold'>
              {t('Our Mission and Vision', { ns: 'aboutUs' })}
            </h2>
          </div>

          {/* Contenido con más espacio arriba */}
          <div className='pt-16 space-y-16 px-4 md:px-10'>
            {/* Misión */}
            <div className='flex flex-col items-center md:flex-row md:items-start gap-10'>
              {/* Imagen */}
              <div className='w-28 h-28 bg-[#f7ea21] rounded-full p-3 flex items-center justify-center'>
                <img
                  src={imgMision}
                  alt='Nuestra misión en SINAG'
                  loading='lazy'
                  className='w-full h-full object-contain'
                />
              </div>
              {/* Texto */}
              <div className='text-center md:text-left w-full'>
                <span className='text-2xl font-semibold block'>
                  {t('Mission', { ns: 'aboutUs' })}
                </span>
                <p className='text-xl mt-2'>
                  {t('To help our clients achieve their business goals', {
                    ns: 'aboutUs',
                  })}
                  {t('through innovative digital strategies that not only', {
                    ns: 'aboutUs',
                  })}
                  {t(
                    'generate visibility but turn impact into tangible results',
                    { ns: 'aboutUs' }
                  )}
                </p>
              </div>
            </div>

            {/* Visión */}
            <div className='flex flex-col items-center md:flex-row md:items-start gap-10'>
              {/* Imagen */}
              <div className='w-28 h-28 bg-[#f7ea21] rounded-full p-3 flex items-center justify-center'>
                <img
                  src={imgVision}
                  alt='Nuestra visión en SINAG'
                  loading='lazy'
                  className='w-full h-full object-contain'
                />
              </div>
              {/* Texto */}
              <div className='text-center md:text-left w-full'>
                <span className='text-2xl font-semibold block'>
                  {t('Vision', { ns: 'aboutUs' })}
                </span>
                <p className='text-xl mt-2'>
                  {t(
                    'To be the leading digital consulting firm in the region, recognized for our ability to turn challenges into',
                    { ns: 'aboutUs' }
                  )}
                  {t(
                    'opportunities for digital growth, delivering personalized, results-driven services',
                    { ns: 'aboutUs' }
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='w-[80%] mt-16 mx-auto flex flex-col md:flex-row items-stretch gap-5'>
        <div className='w-full md:w-1/2 flex justify-center md:justify-start items-stretch order-2 md:order-1'>
          <img
            src='https://res.cloudinary.com/drp50uz32/image/upload/f_auto,q_auto/gssr6hpkouxy0xb1uhru.png'
            alt='Collage de valores de SINAG'
            loading='lazy'
            className='w-full h-full object-cover rounded-lg'
          />
        </div>

        <div className='w-full md:w-1/2 pl-0 md:pl-7 flex flex-col justify-center text-center md:text-left order-1 md:order-2'>
          <h2 className='text-3xl mb-5 font-extrabold'>
            {t('Our Values', { ns: 'aboutUs' })}
          </h2>

          <span className='text-2xl font-semibold flex items-center justify-center md:justify-start gap-3'>
            <div className={`${styles.playButton} hidden md:flex`}></div>
            {t('Continuous Innovation', { ns: 'aboutUs' })}
          </span>
          <p className='text-xl mt-2 mb-2'>
            {t(
              'We stay ahead of the curve, using cutting-edge technologies and',
              { ns: 'aboutUs' }
            )}
            {t('methodologies like React, Node.js, MongoDB,', {
              ns: 'aboutUs',
            })}
            {t('Shopify, WooCommerce, and more', { ns: 'aboutUs' })}
          </p>

          <span className='text-2xl mt-5 font-semibold flex items-center justify-center md:justify-start gap-3'>
            <div className={`${styles.playButton} hidden md:flex`}></div>
            {t('Results-Oriented Approach', { ns: 'aboutUs' })}
          </span>
          <p className='text-xl mt-2 mb-2'>
            {t(
              'At SINAG, we don’t just create plans; we turn them into digital success',
              { ns: 'aboutUs' }
            )}
            {t('We are obsessed with measuring and improving every outcome', {
              ns: 'aboutUs',
            })}
          </p>

          <span className='text-2xl mt-5 font-semibold flex items-center justify-center md:justify-start gap-3'>
            <div className={`${styles.playButton} hidden md:flex`}></div>
            {t('Commitment to Our Clients', { ns: 'aboutUs' })}
          </span>
          <p className='text-xl mt-2 mb-2'>
            {t('We focus on building trust-based relationships by', {
              ns: 'aboutUs',
            })}
            {t('listening to and understanding your specific needs', {
              ns: 'aboutUs',
            })}
          </p>

          <span className='text-2xl mt-5 font-semibold flex items-center justify-center md:justify-start gap-3'>
            <div className={`${styles.playButton} hidden md:flex`}></div>
            {t('Collaboration and Teamwork', { ns: 'aboutUs' })}
          </span>
          <p className='text-xl mt-2 mb-10'>
            {t('We believe in the power of ideas and collective work, where', {
              ns: 'aboutUs',
            })}
            {t('every team member contributes their unique talent and vision', {
              ns: 'aboutUs',
            })}
          </p>
        </div>
      </section>

      <section className='mt-10 mb-20 w-full py-[7.5rem] px-4 md:px-[11rem] mx-auto flex flex-col items-center text-center md:text-left md:flex-row md:items-stretch bg-gradient-to-r from-gray-100 to-gray-400'>
        <div className='md:w-2/3 flex flex-col'>
          <h2 className='text-3xl font-bold'>
            {t('Our Commitment to You', { ns: 'aboutUs' })}
          </h2>
          <p className='text-xl mt-4'>
            {t(
              'At SINAG, we understand that digital success is not a coincidence',
              { ns: 'aboutUs' }
            )}
            {t('but the result of focused, strategic, and dedicated work', {
              ns: 'aboutUs',
            })}
            {t('We are committed to supporting you at every stage, from', {
              ns: 'aboutUs',
            })}
            {t(
              'planning to implementation and optimization of every campaign',
              { ns: 'aboutUs' }
            )}
            {t('strategy. We know that each client is unique', {
              ns: 'aboutUs',
            })}
            {t('and so should be the journey we take together', {
              ns: 'aboutUs',
            })}
          </p>
          <p className='text-xl mt-4'>
            {t(
              'That’s why we offer a comprehensive and flexible approach, capable of',
              { ns: 'aboutUs' }
            )}
            {t(
              'adapting to the ever-changing needs of your business. We want to be',
              { ns: 'aboutUs' }
            )}
            {t(
              'your digital partner, a team that understands the market and technology',
              { ns: 'aboutUs' }
            )}
            {t('to guide you toward the growth you seek', {
              ns: 'aboutUs',
            })}
          </p>
        </div>

        <div className='md:w-1/3 flex justify-center items-center mt-8 md:mt-0'>
          <img
            src={imgCompromise}
            alt='Nuestro compromiso'
            className='w-[12rem] h-[12rem] md:w-[15rem] md:ml-28 md:h-full'
          />
        </div>
      </section>

      <ObjectivesSection />

      <div className='flex flex-col items-center text-center px-8 py-20 bg-gradient-to-b from-white to-[#f7ea21]'>
        {/* Redes Sociales */}
        <h2 className='text-4xl sm:text-5xl font-semibold mb-6'>
          {t('Follow us on Our Networks', { ns: 'contact' })}
        </h2>
        <p className='text-2xl text-gray-700 italic mb-10 max-w-2xl'>
          {t('Stay updated on our latest news, projects and', {
            ns: 'contact',
          })}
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
              alt='LinkedIn oficial de SINAG'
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
              alt='Instagram oficial de SINAG'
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
              alt='Facebook oficial de SINAG'
              className='h-16 sm:h-20 transition-transform transform hover:scale-110'
            />
          </a>
        </div>

        <h2 className='text-xl sm:text-2xl font-bold mb-6'>
          {t('READY TO GET STARTED?', { ns: 'contact' })}
        </h2>
        <p className='text-3xl sm:text-4xl font-extrabold mb-12 leading-tight'>
          {t("LET'S TAKE THE FIRST", { ns: 'contact' })} <br />{' '}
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
