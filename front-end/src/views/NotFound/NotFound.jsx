import { useTranslation } from 'react-i18next';
import NavBar from '@/components/NavBar/NavBar';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <>
      <NavBar />
      <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center px-6'>
        <h1 className='text-7xl font-bold text-[#f7ea21]'>404</h1>
        <h2 className='text-2xl font-semibold text-gray-800 mt-4'>
          {t('Page not found')}
        </h2>
        <p className='text-gray-600 mt-2'>
          {t('Sorry, the page you are looking for does not exist or has been moved.')}
        </p>
        <a
          href='/'
          aria-label='Volver al inicio'
          className='mt-6 px-6 py-3 bg-[#f7ea21] text-gray-900 text-lg font-semibold rounded-lg shadow-md transition 
             hover:bg-[#e6d61a] hover:text-gray-800'
        >
          {t('Back to home')}
        </a>
      </div>
    </>
  );
}
