import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { plans } from './Plans';

export default function PlanOptions() {
  const [activeIndex, setActiveIndex] = useState(null);
  const contentRefs = useRef([]);
  const { t } = useTranslation();

  useEffect(() => {
    contentRefs.current = contentRefs.current.slice(0, plans.length);
  }, []);

  const handleSetIndex = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className='w-[90%] bg-white mx-auto py-16'>
      <h2 className='text-2xl md:text-3xl text-center font-bold py-5 max-w-[90%] md:max-w-[75%] mx-auto'>
        ¡{t('Choose the plan that best suits your business and get started today', { ns: 'plan360' })}!
      </h2>

      <div className='justify-center flex flex-wrap py-6'>
        {plans.map((plan, index) => (
          <div key={plan.titleKey} className='w-[90%] mb-6'>
            {/* Cabecera del plan (siempre visible) */}
            <div className='flex flex-col md:flex-row border-l-8 border-[#f7ea21] bg-gradient-to-r from-gray-100 to-gray-400 items-center text-center md:text-left'>
              <div className='px-8 md:px-14 py-10 flex flex-col w-full md:w-[70%] items-center md:items-start'>
                <span className='text-xl text-gray-500'>Pack</span>
                <h3 className='text-2xl font-semibold italic'>{t(plan.titleKey, { ns: 'plan360' })}</h3>
                <p className='my-10 text-xl'>{t(plan.descriptionKey, { ns: 'plan360' })}</p>
                <div className='flex flex-col md:flex-row md:space-x-36 items-center md:items-start'>
                  <button
                    onClick={() => handleSetIndex(index)}
                    className='pb-4 md:pb-0 text-xl text-[#f7ea21] font-semibold flex items-center'
                  >
                    {t('See plan details', { ns: 'plan360' })}
                  </button>
                  <p className='text-xl text-gray-900 font-bold'>
                    {plan.price} / {t('month', { ns: 'plan360' })}
                  </p>
                </div>
              </div>
              <div className='hidden md:flex flex-1 h-full'>
                {plan.img && (
                  <img
                    src={plan.img}
                    alt={plan.titleKey}
                    className='w-full h-full object-cover'
                  />
                )}
              </div>
            </div>

            {/* Contenido del acordeón (oculto/visible según estado) */}
            <div
              ref={(el) => (contentRefs.current[index] = el)}
              style={{
                maxHeight:
                  activeIndex === index
                    ? `${contentRefs.current[index]?.scrollHeight}px`
                    : '0',
                opacity: activeIndex === index ? '1' : '0',
                transition: 'max-height 0.5s ease, opacity 0.5s ease',
                overflow: 'hidden',
              }}
              className='p-8 bg-white border border-gray-200'
            >
              <h4 className='text-xl font-bold mb-6'>{t('The pack includes:', { ns: 'plan360' })}</h4>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                {Object.values(plan.includesKey).map((detail, i) => (
                  <div key={i} className='flex items-start text-xl'>
                    <span className='text-green-500 mr-2 text-xl'>✔</span>
                    {t(detail, { ns: 'plan360' })}
                  </div>
                ))}
              </div>
              <div className='flex justify-center md:justify-end mt-8'>
                <a href='#contact' className='bg-[#f7ea21] text-xl text-black py-4 px-8 font-semibold'>
                  {t('Contract Plan', { ns: 'plan360' })}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}