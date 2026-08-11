export default function PlansSectionSkeleton() {
  return (
    <>
      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .shimmer {
          position: relative;
          overflow: hidden;
          background-color: #d1d5db; /* gray-300 */
        }
        .shimmer::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.3),
            transparent
          );
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }
      `}</style>

      <div className='mt-16 bg-gradient-to-r from-gray-100 to-gray-400 py-16 flex flex-col items-center'>
        {/* Título */}
        <div className='shimmer mb-5 w-[320px] md:w-[600px] h-[60px] rounded border-4 border-black bg-white' />

        {/* Subtítulo */}
        <div className='shimmer mt-2 mb-12 w-[280px] md:w-[540px] h-[30px] rounded' />

        {/* Contenedor tarjetas */}
        <div className='flex flex-col md:flex-row justify-between gap-10 w-full max-w-6xl px-4'>
          {[...Array(2)].map((_, i) => (
            <div
              key={i}
              className='relative flex flex-col p-8 w-full md:w-[49%] shadow-lg bg-[#f7ea21] shadow-black mx-auto'
            >
              {/* Simulación del SVG decorativo con círculo gris grande */}
              <div className='absolute right-0 top-1/2 -translate-y-1/2 -translate-x-4 z-[-1]'>
                <div className='shimmer rounded-full w-52 h-52 opacity-50 bg-gray-200' />
              </div>

              {/* Contenido de texto */}
              <div className='flex flex-col flex-grow space-y-4'>
                <div className='shimmer h-10 rounded w-3/4' />
                <div className='shimmer h-6 rounded w-full max-w-[70%]' />
                <div className='shimmer h-6 rounded w-full max-w-[60%]' />
              </div>

              {/* Botón */}
              <div className='shimmer mt-10 bg-white w-[17rem] h-12 border-2 border-black rounded' />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
