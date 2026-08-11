import { useContactForm } from '@/hooks/useContactForm';
import { useTranslation } from 'react-i18next';
import { Suspense, lazy } from 'react';

const ReCAPTCHA = lazy(() => import('react-google-recaptcha'));

export default function ContactForm({ title, span }) {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    errors,
    onSubmit,
    handleCaptchaChange,
    setRecaptchaRef,
  } = useContactForm();

  return (
    <div
      id='contactForm'
      className='mt-5 mb-10 border-l-[20px] border-r-[20px] border-black w-full lg:w-[90%] mx-auto px-4 sm:px-6 lg:px-8'
    >
      <div className='bg-black text-white p-6 sm:p-8 w-full lg:w-[100%] mx-auto'>
        <h1 className='text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center'>
          {t(title)} <span className='font-light'>{t(span)}</span>
        </h1>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className='grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 py-4 sm:py-8 sm:px-16'
        >
          {/* Primera columna */}
          <div className='flex flex-col gap-4'>
            <input
              type='text'
              name='name'
              placeholder={t('Name')}
              className='bg-transparent border-b-2 border-gray-500 focus:outline-none focus:border-[#f7ea21] p-2 text-sm sm:text-base'
              {...register('name')}
            />
            {errors.name && (
              <p className='text-red-500 text-sm'>{errors.name.message}</p>
            )}

            <input
              type='text'
              name='website'
              placeholder={t('Website')}
              className='bg-transparent border-b-2 border-gray-500 focus:outline-none focus:border-[#f7ea21] p-2 text-sm sm:text-base'
              {...register('website')}
            />
            {errors.website && (
              <p className='text-red-500 text-sm'>{errors.website.message}</p>
            )}

            <input
              type='email'
              name='email'
              placeholder={t('Email')}
              className='bg-transparent border-b-2 border-gray-500 focus:outline-none focus:border-[#f7ea21] p-2 text-sm sm:text-base'
              {...register('email')}
            />
            {errors.email && (
              <p className='text-red-500 text-sm'>{errors.email.message}</p>
            )}

            <input
              type='tel'
              name='phone'
              placeholder={t('Phone')}
              className='bg-transparent border-b-2 border-gray-500 focus:outline-none focus:border-[#f7ea21] p-2 text-sm sm:text-base'
              {...register('phone')}
            />
            {errors.phone && (
              <p className='text-red-500 text-sm'>{errors.phone.message}</p>
            )}
          </div>

          {/* Segunda columna */}
          <div className='flex flex-col gap-4'>
            <select
              name='service'
              className='bg-black border-b-2 border-gray-500 focus:outline-none focus:border-[#f7ea21] p-2 text-sm sm:text-base'
              {...register('service')}
            >
              <option value='' disabled>
                {t('Select Services')}
              </option>
              <option value='web-development'>{t('Web Development')}</option>
              <option value='ecommerce-development'>
                {t('Ecommerce Development')}
              </option>
              <option value='application-development'>
                {t('Application Development')}
              </option>
              <option value='software-development'>
                {t('Software Development')}
              </option>
              <option value='marketing'>{t('Marketing')}</option>
              <option value='digital-growth'>{t('Digital Growth')}</option>
              <option value='360-cotatizacion'>{t('Plan 360 - Quote')}</option>
              <option value='360-pack-emprendedor'>
                {t('Plan 360 - Entrepreneur Pack')}
              </option>
              <option value='360-pack-empresa-mediana'>
                {t('Plan 360 - Medium Business Pack')}
              </option>
              <option value='360-pack-empresa-grande'>
                {t('Plan 360 - Large Business Pack')}
              </option>
            </select>
            {errors.service && (
              <p className='text-red-500 text-sm'>{errors.service.message}</p>
            )}

            <textarea
              name='message'
              placeholder={t('Message')}
              rows='6'
              className='bg-transparent border-b-2 border-gray-500 focus:outline-none focus:border-[#f7ea21] p-2 text-sm sm:text-base resize-none'
              {...register('message')}
            />
            {errors.message && (
              <p className='text-red-500 text-sm'>{errors.message.message}</p>
            )}
          </div>

          {/* reCAPTCHA */}

          <div
            className='flex justify-center mt-5 ml-16 md:ml-[40em]'
            style={{ transform: 'scale(0.73)', transformOrigin: '0 0' }}
          >
            <Suspense
              fallback={
                <div
                  className='w-[304px] h-[78px] bg-gray-300 animate-pulse rounded flex items-center justify-center text-sm text-gray-600'
                  style={{ transform: 'scale(0.73)', transformOrigin: '0 0' }}
                >
                  Cargando reCAPTCHA...
                </div>
              }
            >
              <ReCAPTCHA
                ref={setRecaptchaRef}
                sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                onChange={handleCaptchaChange}
              />
            </Suspense>
          </div>

          {/* Botón */}
          <div className='col-span-1 md:col-span-2 flex justify-center md:justify-end mt-4 sm:mt-5'>
            <button
              type='submit'
              className='bg-[#f7ea21] w-32 sm:w-36 h-12 sm:h-16 text-black font-bold py-2 px-6 sm:px-8 hover:bg-[#d6c71c] transition-all'
            >
              {t('SEND')} &gt;
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
