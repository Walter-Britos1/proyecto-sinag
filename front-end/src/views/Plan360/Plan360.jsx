import { useTranslation } from 'react-i18next';
import Arrow from '@/components/Arrow/Arrow';
import PlanOptions from '@/components/PlanOptions/PlanOptions';
import ContactForm from '@/components/ContactForm/ContactForm';
import NavBar from '@/components/NavBar/NavBar';

export default function Plan360() {
  const { t } = useTranslation();

  return (
    <>
      <div className='relative min-h-[35vh] md:min-h-[70vh] lg:min-h-[35vh]'>
        {/* Imagen de fondo */}
        <img
          src='https://res.cloudinary.com/dspojyokv/image/upload/f_auto,q_auto/fondo_snrxfx.jpg'
          alt='Fondo moderno y profesional para la sección Plan360 en SINAG'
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
        <div className='relative min-h-[35vh] md:min-h-[70vh] lg:min-h-[35vh]'>
          <section className='flex flex-col relative items-center justify-center my-16'>
            <h1 className='text-center text-2xl md:text-4xl font-medium leading-relaxed whitespace-pre-wrap mt-8 sm:mt-0 max-w-[90%] mx-auto'>
              {t('DIGITAL GROWTH PLANS', { ns: 'plan360' })}
            </h1>
            <button
              onClick={() => {
                const el = document.getElementById('planes');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className='mb-5 sm:mb-16 inline-flex justify-center text-center'
              aria-label='Ir al área de planes de SINAG'
            >
              <Arrow color='black' />
            </button>
          </section>
        </div>
      </div>

      <h2 id='planes' className='text-center border-y-4 border-black py-8'>
        <div className='text-xl md:text-3xl font-bold max-w-[90%] mx-auto'>
          🚀{' '}
          {t('You have two options to boost your business with SINAG ', {
            ns: 'plan360',
          })}{' '}
          🚀
        </div>
      </h2>

      <div className='bg-gradient-to-r from-gray-100 to-gray-400'>
        <section className='flex flex-col md:flex-row justify-center items-start gap-32 w-[91%] mx-auto py-16'>
          {/* Opción 1 */}
          <div className='w-full md:w-[40%] border-2 border-black shadow-lg p-4 bg-[#B8B8B8] relative mb-8 md:mb-0 flex flex-col items-start pb-10'>
            <span className='text-lg md:text-xl absolute -top-5 left-1/2 transform -translate-x-1/2 bg-[#f7ea21] text-black font-bold w-[80%] text-center px-6 py-2 rounded-full border-2 border-black'>
              {t('OPTION 1: Single Purchase', { ns: 'plan360' })}
            </span>
            <span className='mt-8 block text-lg md:text-xl px-4 text-left'>
              📦 <strong>{t('Includes', { ns: 'plan360' })}</strong>
            </span>
            <ul className='mt-3 space-y-2 text-lg md:text-xl px-4'>
              <li>
                • {t('Custom', { ns: 'plan360' })}{' '}
                <strong>{t('web / store / app', { ns: 'plan360' })}</strong>{' '}
                {t('a medida', { ns: 'plan360' })}
              </li>
              <li>
                • {t('Delivery on', { ns: 'plan360' })}{' '}
                <strong>{t('time with', { ns: 'plan360' })}</strong>{' '}
                {t('source code', { ns: 'plan360' })}
              </li>
              <li>
                • {t('Includes', { ns: 'plan360' })}{' '}
                <strong>
                  {t('training and initial support', { ns: 'plan360' })}
                </strong>
              </li>
              <li>
                • {t('Ideal for those who prefer', { ns: 'plan360' })}{' '}
                <strong>{t('single payment', { ns: 'plan360' })}</strong>{' '}
                {t('and self-management.', { ns: 'plan360' })}
              </li>
            </ul>
            <span className='block my-8 px-4 text-lg md:text-xl'>
              💰 {t('Price: From', { ns: 'plan360' })}{' '}
              <strong>$5.000 USD</strong>,{' '}
              {t('depending on complexity.', { ns: 'plan360' })}
            </span>
            <div className='flex'>
              <a
                href='#contact'
                className='absolute bottom-[-20px] left-1/2 transform -translate-x-1/2 bg-[#f7ea21] text-black font-bold px-4 py-2 border-2 border-black transition hover:bg-black hover:text-white w-[80%] md:w-[50%] text-center'
              >
                ¡{t('QUOTE YOUR PROJECT NOW', { ns: 'plan360' })}!
              </a>
            </div>
          </div>

          {/* Opción 2 */}
          <div className='w-full md:w-[50%] border-2 border-black shadow-lg bg-[#B8B8B8] relative'>
            <div className='bg-[#f7ea21] text-black font-bold px-6 py-2 rounded-full border-2 border-black absolute top-0 -translate-y-1/2 left-1/2 transform -translate-x-1/2 w-[90%] text-center text-base md:text-xl'>
              {t('OPTION 2: Monthly Comprehensive Plan (12 months)', {
                ns: 'plan360',
              })}
            </div>

            <div className='px-6 py-8'>
              <div className='mt-5 text-lg md:text-xl'>
                📦 <strong>{t('Includes', { ns: 'plan360' })}</strong>
              </div>
              <ul className='mt-2 space-y-2 text-xl'>
                <li>
                  • {t('Development of', { ns: 'plan360' })}{' '}
                  <strong>{t('web / store / app', { ns: 'plan360' })}</strong>.
                </li>
                <li>
                  •{' '}
                  <strong>
                    {t('Social media and content management', {
                      ns: 'plan360',
                    })}
                  </strong>{' '}
                  {t('and content.', { ns: 'plan360' })}
                </li>
                <li>
                  •{' '}
                  <strong>{t('Digital Advertising', { ns: 'plan360' })}</strong>{' '}
                  {t('on Google & Meta', { ns: 'plan360' })}.
                </li>
                <li>
                  •{' '}
                  <strong>
                    {t('Hosting + technical maintenance', { ns: 'plan360' })}
                  </strong>
                  .
                </li>
                <li>
                  •{' '}
                  <strong>
                    {t('Monthly report and strategy', { ns: 'plan360' })}
                  </strong>
                  .
                </li>
                <li>
                  • <strong>{t('Minimum contract:', { ns: 'plan360' })}</strong>{' '}
                  {t('12 months', { ns: 'plan360' })}.
                </li>
              </ul>

              <div className='mt-6 text-xl text-center'>
                💡 <strong>{t('Advantage:', { ns: 'plan360' })}</strong>{' '}
                {t('You will get a', { ns: 'plan360' })}
                <strong> {t('web, store or app', { ns: 'plan360' })}</strong>
                <br />+{' '}
                {t('Digital strategy WITHOUT paying for everything at once', {
                  ns: 'plan360',
                })}
                .
              </div>
            </div>

            <div className='text-xl border-t-2 border-black py-4 px-6 text-center bg-white'>
              {t('At the end of the contract, the site becomes yours', {
                ns: 'plan360',
              })}
              <br />
              {t('with all files and source code.', { ns: 'plan360' })}
            </div>
          </div>
        </section>

        <PlanOptions />

        <div className='flex flex-col items-center justify-center py-16'>
          <a
            href='mailto:empezar@sinag.online'
            className='relative inline-flex justify-center items-center text-base sm:text-lg px-12 py-4 sm:px-16 sm:py-6 font-medium group bg-[#f7ea21]'
          >
            <span className='absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-black group-hover:-translate-x-0 group-hover:-translate-y-0'></span>
            <span className='absolute inset-0 w-full h-full bg-[#f7ea21] border-2 border-black group-hover:bg-black'></span>
            <span className='relative flex items-center justify-center w-full h-full text-black group-hover:text-white'>
              {t('REQUEST YOUR PLAN NOW!', { ns: 'plan360' })}
            </span>
          </a>
        </div>
      </div>

      <div id='contact' className='bg-[#f7ea21] py-16'>
        <ContactForm
          title={t('Talk to our team and  ', { ns: 'plan360' })}
          span={t('start your digital transformation today', { ns: 'plan360' })}
        />
      </div>
    </>
  );
}
