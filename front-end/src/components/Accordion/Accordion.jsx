import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import faqImg from '@/img/FAQs.svg';

export default function Accordion({ namespace }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const contentRefs = useRef([]);
  const { t } = useTranslation(namespace);

  const questions = t('faq.questions', { returnObjects: true });

  const handleSetIndex = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      aria-labelledby='faq-title'
      className='flex flex-col md:flex-row w-[90%] mx-auto'
    >
      {/* Imagen ilustrativa */}
      <div className='w-full md:w-1/2 flex justify-center items-center mb-8 md:mb-0'>
        <img
          src={faqImg}
          alt='Preguntas frecuentes de Sinag'
          lang='lazy'
          className='w-[70%]'
        />
      </div>

      {/* Acordeón */}
      <div className='mt-10 md:mt-32 w-full md:w-1/2'>
        <h2 id='faq-title' className='sr-only'>
          Preguntas frecuentes
        </h2>

        {questions.map((question, index) => {
          const questionId = `faq-question-${index}`;
          const answerId = `faq-answer-${index}`;
          const isActive = activeIndex === index;

          return (
            <article key={index} className='mb-12'>
              <button
                className='w-full text-left p-4 bg-black text-white flex justify-between items-center'
                onClick={() => handleSetIndex(index)}
                aria-expanded={isActive}
                aria-controls={answerId}
                id={questionId}
              >
                <span className='text-xl'>{question.question}</span>
                <span className='text-xl'>{isActive ? '-' : '+'}</span>
              </button>

              <div
                id={answerId}
                role='region'
                aria-labelledby={questionId}
                ref={(el) => (contentRefs.current[index] = el)}
                style={{
                  maxHeight: isActive
                    ? `${contentRefs.current[index]?.scrollHeight}px`
                    : '0',
                  opacity: isActive ? '1' : '0',
                  transition: 'max-height 0.5s ease, opacity 0.5s ease',
                  overflow: 'hidden',
                }}
                className='p-4 bg-white text-xl text-black border-2 border-black'
              >
                {question.answer}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
