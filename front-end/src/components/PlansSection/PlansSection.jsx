import { useTranslation } from 'react-i18next';

export default function PlansSection() {
  const { t } = useTranslation();

  return (
    <div className='mt-16 bg-gradient-to-r from-gray-100 to-gray-400 py-16 flex flex-col items-center'>
      <h2 className='mb-5 text-center text-4xl text-black py-6 px-8 md:px-40 font-bold bg-white border-4 border-black break-words'>
        {t('Digital Growth Plans')}
      </h2>
      <span className='block mt-2 mb-12 text-2xl text-center text-black font-semibold'>
        {t('You have two options to boost your business with SINAG')}
      </span>
      <div className='flex flex-col md:flex-row justify-between gap-10 w-full max-w-6xl px-4'>
        {/* Primera tarjeta */}
        <div className='flex flex-col p-8 w-full md:w-[49%] shadow-lg bg-[#f7ea21] shadow-black transform transition-all duration-300 hover:scale-105 hover:shadow-[0px_20px_30px_rgba(0,0,0,0.7)] mx-auto'>
          <div className='absolute right-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-[-1]'>
            <svg
              viewBox='0 0 100 100'
              className='w-52 h-52 text-[#fffffe] opacity-50'
            >
              <circle
                cx='50'
                cy='50'
                r='45'
                fill='none'
                stroke='currentColor'
                strokeWidth='8'
              />
              <path
                d='M30 50 L45 65 L70 35'
                fill='none'
                stroke='currentColor'
                strokeWidth='8'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </div>
          <div className='flex flex-col flex-grow'>
            <p className='text-3xl font-extrabold'>{t('One-time purchase')}</p>
            <span className='text-xl mt-2 block'>
              {t('of your web site online store')}
            </span>
          </div>
          <a
            href='#contactForm'
            className='mt-10 bg-white w-[17rem] h-12 border-2 border-black text-center p-3'
          >
            {t('QUOTE')}
          </a>
        </div>

        {/* Segunda tarjeta */}
        <div className='flex flex-col p-8 w-full md:w-[49%] shadow-lg bg-[#f7ea21] shadow-black transform transition-all duration-300 hover:scale-105 hover:shadow-[0px_20px_30px_rgba(0,0,0,0.7)] mx-auto'>
          <div className='absolute right-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-[-1]'>
            <svg
              viewBox='0 0 100 100'
              className='w-52 h-52 text-[#fffffe] opacity-50'
            >
              <circle
                cx='50'
                cy='50'
                r='45'
                fill='none'
                stroke='currentColor'
                strokeWidth='8'
              />
              <path
                d='M30 50 L45 65 L70 35'
                fill='none'
                stroke='currentColor'
                strokeWidth='8'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </div>
          <div className='flex flex-col flex-grow'>
            <p className='text-3xl font-extrabold'>{t('Monthly plan')}</p>
            <span className='text-xl mt-2 block'>
              {t('all-inclusive and at the end')} <br />
              {t('the web is yours')}
            </span>
          </div>
          <a
            href='#contactForm'
            className='mt-10 bg-white w-[17rem] h-12 border-2 border-black text-center p-3'
          >
            {t('CONTRACT PLAN')}
          </a>
        </div>
      </div>
    </div>
  );
}
