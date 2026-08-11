import { useTranslation } from 'react-i18next';

export default function WorkProcessesSection({ namespace }) {
  const { t } = useTranslation(namespace);

  const process = t('proc.process', { returnObjects: true });

  return (
    <>
      <div className='flex flex-col items-center justify-center pt-28 bg-[#f7ea21]'>
        {/* Título con fuente más pequeña en móviles */}
        <h2 className='mb-16 text-center text-3xl md:text-5xl text-black py-6 px-10 md:px-16 font-bold bg-white border-4 border-black'>
          {t('Work Process', { ns: 'ecommerce' })}
        </h2>
      </div>

      <div className='bg-[#f7ea21] pb-28 px-4 md:px-10 flex justify-center'>
        {/* Contenedor de tarjetas: flex en desktop, columna en móviles */}
        <div className='flex flex-col md:flex-row justify-center gap-6 w-full md:w-auto'>
          {process.map(({ id, title, description }) => (
            <div
              key={id}
              className='relative flex flex-col items-center bg-white text-black border-4 border-black shadow-lg shadow-black p-8 w-full md:w-[calc(90%/5)] min-w-[200px]'
            >
              <span className='absolute -top-7 left-1/2 transform -translate-x-1/2 bg-white border-4 border-black rounded-full w-14 h-14 flex items-center justify-center text-black font-bold text-2xl'>
                {id}
              </span>
              <div className='pt-10'>
                {/* Título y descripción centrados en móviles */}
                <p className='text-2xl font-bold text-center md:text-left'>
                  {title}
                </p>
                <p className='text-lg mt-3 text-center md:text-left'>
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}