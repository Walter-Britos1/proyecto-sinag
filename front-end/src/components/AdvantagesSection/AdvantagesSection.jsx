import { useTranslation } from 'react-i18next';

export default function AdvantagesSection({ namespace, title }) {
  const { t } = useTranslation(namespace);

  const advantages = t('adv.advantages', { returnObjects: true });

  return (
    <section
      aria-labelledby='advantages-title'
      className='py-12 bg-gradient-to-r from-gray-100 to-gray-400'
    >
      <h2
        id='advantages-title'
        className='mb-10 text-center text-2xl md:text-4xl font-bold'
      >
        {title}
      </h2>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-8 w-[75%] mx-auto'>
        {advantages.map((advantage, index) => (
          <article
            key={advantage.title}
            className={`mb-10 h-38 ${
              advantages.length % 2 !== 0 && index === advantages.length - 1
                ? 'md:flex md:justify-center md:col-span-2'
                : ''
            }`}
          >
            <div
              className={`flex flex-col border-l-[1em] border-[#f7ea21] p-8 items-center w-full bg-gray-200 shadow-lg shadow-black transform transition-all duration-300 hover:scale-105 hover:shadow-[0px_20px_30px_rgba(0,0,0,0.7)] h-full ${
                advantages.length % 2 !== 0 && index === advantages.length - 1
                  ? 'md:w-1/2'
                  : ''
              }`}
            >
              <h3 className='text-2xl font-bold text-center sm:text-left'>
                {advantage.title}
              </h3>
              <p className='text-xl mt-2 text-center'>{advantage.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
