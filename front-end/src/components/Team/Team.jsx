import { team } from './Team';
import { useTranslation } from 'react-i18next';

export default function Team() {
  const { t } = useTranslation();

  return (
    <main className='relative bg-gradient-to-r from-gray-100 to-gray-400 pb-20'>
      <aside className='hidden md:block absolute top-1/2 transform -translate-y-1/2 h-48 bg-[#f7ea21] w-full'></aside>

      <header>
        <h1 className='font-bold text-4xl text-center py-10 relative'>
          {t('OUR TEAM', { ns: 'aboutUs' })}
        </h1>
      </header>

      <section className='py-16'>
        <div className='flex flex-col sm:flex-row justify-center gap-16 mt-10 w-[90%] mx-auto'>
          {team.slice().map(({ name, description, img, profile }) => (
            <article
              key={name}
              className='w-full sm:w-[30%] flex flex-col bg-white text-black overflow-hidden shadow-lg shadow-black transform transition-all duration-300 hover:scale-105 hover:shadow-[0px_20px_30px_rgba(0,0,0,0.7)]'
            >
              <div className='flex flex-col p-10 h-full'>
                <header className='flex-grow'>
                  <figure className='w-32 h-32 mb-4 mx-auto overflow-hidden'>
                    <img
                      src={img}
                      alt={`Foto de ${name} - equipo SINAG`}
                      className='object-cover w-full h-full rounded-full border-4 border-gray-400'
                    />
                  </figure>
                  <h2 className='text-2xl font-bold text-center border-b-4 border-black pb-2'>
                    {name}
                  </h2>
                  <p className='text-xl mt-3 text-center'>{description}</p>
                </header>

                <footer className='flex justify-center mt-4'>
                  <a
                    href={profile}
                    className='px-4 py-2 border border-black text-black font-semibold transition duration-300 rounded-none hover:bg-[#5c4ead] hover:text-white'
                    target='_blank'
                    rel='noreferrer'
                  >
                    {t('View profile', { ns: 'aboutUs' })} | in
                  </a>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
