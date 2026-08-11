import { useTypewriter } from '@/hooks/useTypewriter';
import { useTranslation } from 'react-i18next';
import NavBar from '@/components/NavBar/NavBar';
import Arrow from '@/components/Arrow/Arrow';
import CarouselLogos from '@/components/CarouselLogos/CarouselLogos';
import CardServicesSkeleton from '@/skeletons/CardServicesSkeleton';
import PlansSectionSkeleton from '@/skeletons/PlansSectionSkeleton';
import BlogSectionSkeleton from '@/skeletons/BlogSectionSkeleton';
import ContactFormSkeleton from '@/skeletons/ContactFormSkeleton';

import LazySection from '@/utils/LazySection';

const TypewriterText = ({ text, isActive }) => (
  <span className='block h-[1.3em] leading-none'>
    {text}
    {isActive && <span className='animate-pulse'>|</span>}
  </span>
);

export default function Home() {
  const { t, i18n } = useTranslation();
  const texts = [
    t('OPTIMIZE'),
    t('YOUR DIGITAL PRESENCE'),
    t('AND CONNECT YOUR BRAND'),
    t('WITH THE IDEAL CUSTOMER'),
  ];
  const { displayTexts, activeIndex, shouldReset } = useTypewriter(
    i18n,
    texts,
    80
  );

  return (
    <>
      <div className='relative min-h-[35vh] md:min-h-[70vh] lg:min-h-[35vh]'>
        <img
          src='https://res.cloudinary.com/drp50uz32/image/upload/w_1200,f_auto,q_auto/Fondo2_nmuc0d.jpg'
          alt='Fondo principal'
          className='absolute inset-0 w-full h-full object-cover'
          width={1200}
          height={800}
          loading='eager'
          fetchPriority='high'
        />

        <div className='relative z-20'>
          <NavBar />
        </div>

        <div className='mt-[6em] md:mt-0 relative py-10 text-center'>
          <div className='max-w-4xl mx-auto'>
            <div className='h-[120px] md:h-[250px] flex flex-col items-center justify-center'>
              {texts.map((text, index) => (
                <p
                  key={`${i18n.language}-${index}`}
                  className={`text-2xl md:text-4xl ${
                    index === 0 || index === 2 ? 'font-extrabold' : ''
                  } text-black ${index === 0 ? 'tracking-wide' : ''} ${
                    index > 0 ? 'mt-1' : ''
                  } font-sans`}
                >
                  <TypewriterText
                    text={displayTexts[index]}
                    isActive={activeIndex === index && !shouldReset}
                  />
                </p>
              ))}
            </div>
            <button
              onClick={() => {
                const el = document.getElementById('contactForm');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className='relative inline-block mt-10 text-black after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-black after:transition-all after:duration-300 hover:after:w-full z-10'
              aria-label='Ir al formulario de contacto de SINAG'
            >
              {t('Get Started')}
            </button>
          </div>
        </div>
      </div>

      <CarouselLogos />

      <div className='bg-[#f7ea21] pt-16 text-center'>
        <div className='mx-auto'>
          <h2 className='text-5xl md:text-7xl font-extrabold text-black px-5'>
            {t('BOOST')}
          </h2>
          <span className='block mt-2 text-3xl md:text-4xl font-semibold font-sans'>
            {t('YOUR ONLINE BUSINESS')}
          </span>
          <p className='text-lg md:text-2xl text-black font-medium mt-6'>
            {t(
              'Maximize your online presence with tailored digital strategies: from designing high-impact online'
            )}
            <br />
            {t(
              'stores and websites to constantly acquiring new customers. We are'
            )}
            <br />
            {t(
              'digital consultants, here to help your business grow every month.'
            )}
          </p>
        </div>
        <button
          onClick={() => {
            const el = document.getElementById('services');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          className='mt-3 inline-flex justify-center items-center'
          aria-label='Ir al área de servicios de SINAG'
        >
          <Arrow color='white' />
        </button>
        <p className='mt-20 p-3 bg-black text-white text-2xl md:text-[2.7em] md:p-5 font-bold'>
          {t('SERVICES THAT DRIVE YOUR GROWTH')}
        </p>
      </div>

      <p className='mt-6 px-5 text-black text-lg md:text-2xl font-medium text-center'>
        {t(
          'In SINAG we transform your business into a unique digital experience, designing'
        )}
        <br />
        {t(
          'strategies that boost your sales and strengthen your online presence.'
        )}
      </p>

      {/* Carga diferida de secciones pesadas */}
      <LazySection
        importFunc={() => import('@/components/CardServices/CardServices')}
        fallback={<CardServicesSkeleton />}
      />

      <LazySection
        importFunc={() => import('@/components/PlansSection/PlansSection')}
        fallback={
          <div className='mt-16 bg-gradient-to-r from-gray-100 to-gray-400 py-16 flex flex-col items-center'>
            <PlansSectionSkeleton />
          </div>
        }
      />

      <div className='bg-gradient-to-b from-white to-[#f7ea21] py-12'>
        <LazySection
          importFunc={() => import('@/components/BlogSecction/BlogSecction')}
          fallback={
            <div className='m-10 relative w-full h-[450px] mx-auto flex justify-center items-center overflow-hidden'>
              <BlogSectionSkeleton />
            </div>
          }
        />

        <LazySection
          id='contactForm'
          importFunc={() => import('@/components/ContactForm/ContactForm')}
          fallback={<ContactFormSkeleton />}
        />
      </div>
    </>
  );
}
