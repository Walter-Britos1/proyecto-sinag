import { useTranslation } from 'react-i18next';
import imgObjetive1 from '@/img/objetivo1.svg';
import imgObjetive2 from '@/img/objetivo2.svg';
import imgObjetive3 from '@/img/objetivo3.svg';

export default function ObjectivesSection() {
  const { t } = useTranslation();

  return (
    <section className='w-[80%] mx-auto mb-16' aria-label={t('SINAG’s Objectives', { ns: 'aboutUs' })}>
      <h2 className='text-3xl text-center font-bold mb-9'>
        {t('SINAG’s Objectives', { ns: 'aboutUs' })}
      </h2>

      <div className='flex flex-col md:flex-row justify-between mb-8 gap-4'>
        {/* Primera tarjeta */}
        <article className='flex flex-col p-8 items-center w-full md:w-1/2 shadow-lg shadow-black transform transition-all duration-300 hover:scale-105 hover:shadow-[0px_20px_30px_rgba(0,0,0,0.7)] mx-auto md:mx-4'>
          <figure className='flex flex-col items-center'>
            <img 
              src={imgObjetive1} 
              alt='SINAG helps businesses digitize and connect with their audience' 
              className='w-36 h-36 object-cover' 
            />
            <figcaption className='sr-only'>
              {t('To help businesses of all sizes', { ns: 'aboutUs' })} {t('digitize their operations and connect effectively with their audience', { ns: 'aboutUs' })}
            </figcaption>
          </figure>
          <p className='text-center text-xl mt-5'>
            <strong className='font-bold'>
              {t('To help businesses of all sizes', { ns: 'aboutUs' })}
            </strong>
            {t('digitize their operations and connect effectively with their audience', { ns: 'aboutUs' })}
          </p>
        </article>

        {/* Segunda tarjeta */}
        <article className='flex flex-col p-8 items-center w-full md:w-1/2 shadow-lg shadow-black transform transition-all duration-300 hover:scale-105 hover:shadow-[0px_20px_30px_rgba(0,0,0,0.7)] mx-auto md:mx-4'>
          <figure className='flex flex-col items-center'>
            <img 
              src={imgObjetive2} 
              alt='SINAG leads in digital innovation and strategy' 
              className='w-36 h-36 object-cover' 
            />
            <figcaption className='sr-only'>
              {t('To be recognized as leaders in digital innovation and strategy', { ns: 'aboutUs' })} {t('staying at the forefront of advanced technologies and market trends', { ns: 'aboutUs' })}
            </figcaption>
          </figure>
          <p className='text-center text-xl mt-5'>
            <strong className='font-bold'>
              {t('To be recognized as leaders in digital innovation and strategy', { ns: 'aboutUs' })}
            </strong>
            {t('staying at the forefront of advanced technologies and market trends', { ns: 'aboutUs' })}
          </p>
        </article>
      </div>

      {/* Tercera tarjeta */}
      <article className='flex flex-col p-8 items-center shadow-lg shadow-black transform transition-all duration-300 hover:scale-105 hover:shadow-[0px_20px_30px_rgba(0,0,0,0.7)] mx-auto w-full md:w-1/2'>
        <figure className='flex flex-col items-center'>
          <img 
            src={imgObjetive3} 
            alt='SINAG offers personalized marketing based on business analysis' 
            className='w-36 h-36 object-cover' 
          />
          <figcaption className='sr-only'>
            {t('To provide personalized marketing solutions', { ns: 'aboutUs' })} {t('based on in-depth business analysis and understanding', { ns: 'aboutUs' })}
          </figcaption>
        </figure>
        <p className='text-center text-xl mt-5'>
          <strong className='font-bold'>
            {t('To provide personalized marketing solutions', { ns: 'aboutUs' })}
          </strong>
          {t('based on in-depth business analysis and understanding', { ns: 'aboutUs' })}
        </p>
      </article>
    </section>
  );
}
