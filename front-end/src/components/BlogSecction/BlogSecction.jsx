import { useTranslation } from 'react-i18next';
import { useCarousel } from '@/hooks/useCarousel';
import { post } from './post';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function BlogSection() {
  const { t } = useTranslation();
  const {
    containerRef,
    handleStart,
    handleMove,
    handleEnd,
    calculateStyles,
    hoverDirection,
    handleMouseMove,
    handleMouseLeave,
  } = useCarousel(post);

  return (
    <div id='blog' className='py-2 mt-[-3.5rem]'>
      <h2 className='text-center border-y-4 border-black text-3xl font-bold mb-8 p-5'>
        {t('OUR BLOG')}
      </h2>

      <div
        className='m-10 relative w-full h-[450px] mx-auto flex justify-center items-center overflow-hidden'
        ref={containerRef}
        onTouchStart={handleStart}
        onTouchMove={handleMove}
        onTouchEnd={handleEnd}
        onMouseDown={handleStart}
        onMouseMove={(e) => {
          handleMove(e);
          handleMouseMove(e);
        }}
        onMouseUp={handleEnd}
        onMouseLeave={(e) => {
          handleEnd(e);
          handleMouseLeave();
        }}
      >
        {post.map((item, index) => (
          <div
            key={item.id}
            className='absolute w-[300px] h-[400px] transition-all duration-500 shadow-lg overflow-hidden bg-white'
            style={calculateStyles(index)}
          >
            <div className='w-full h-[320px]'>
              <img
                src={item.img}
                alt={item.alt}
                loading='lazy'
                className='w-full h-full object-cover'
              />
            </div>
            <div
              className='w-full p-4 text-center flex flex-col justify-center'
              style={{ height: '80px' }}
            >
              <h3 className='text-base font-bold text-black'>
                {t(item.titleKey)}
              </h3>
            </div>
          </div>
        ))}

        {/* Botones de dirección para deslizamiento */}
        {hoverDirection && (
          <div
            className={`absolute top-1/2 transform -translate-y-1/2 flex items-center mx-[13em]
              ${hoverDirection === 'left' ? 'left-6 text-blue-500' : 'right-6 text-blue-500'}`}
          >
            {hoverDirection === 'left' ? (
              <div className='flex items-center gap-2 bg-white p-3 rounded-full shadow-lg'>
                <ChevronLeft className='w-6 h-6' />
                <span className='text-black text-sm font-bold'>{t('Slide')}</span>
              </div>
            ) : (
              <div className='flex items-center gap-2 bg-white p-3 rounded-full shadow-lg'>
                <span className='text-black text-sm font-bold'>{t('Slide')}</span>
                <ChevronRight className='w-6 h-6' />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
