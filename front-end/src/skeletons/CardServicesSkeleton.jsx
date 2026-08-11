export default function CardServicesSkeleton() {
  return (
    <>
      <style>{`
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
        .shimmer {
          position: relative;
          overflow: hidden;
          background-color: #374151; /* gray-700 */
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

      <section className='bg-white py-10'>
        {/* Primer grupo: 3 tarjetas */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-[90%] mx-auto'>
          {[...Array(3)].map((_, index) => (
            <div
              key={index}
              className='flex flex-col bg-black text-white overflow-hidden shadow-lg shadow-black h-[500px]'
            >
              <div className='shimmer w-full h-1/2' />
              <div className='flex flex-col justify-between p-6 h-1/2'>
                <div className='shimmer h-6 rounded mb-4 mx-auto w-3/4' />
                <div className='shimmer h-4 rounded mb-2 mx-auto w-5/6' />
                <div className='shimmer h-4 rounded mb-2 mx-auto w-2/3' />
                <div className='shimmer h-4 rounded mx-auto w-1/3 mt-auto' />
              </div>
            </div>
          ))}
        </div>

        {/* Segundo grupo: 2 tarjetas */}
        <div className='flex flex-col sm:flex-row justify-center gap-6 mt-10 w-[90%] mx-auto'>
          {[...Array(2)].map((_, index) => (
            <div
              key={index}
              className='h-[500px] w-full sm:w-[30%] flex flex-col bg-black text-white overflow-hidden shadow-lg shadow-black'
            >
              <div className='shimmer w-full h-1/2' />
              <div className='flex flex-col justify-between p-6 h-1/2'>
                <div className='shimmer h-6 rounded mb-4 mx-auto w-3/4' />
                <div className='shimmer h-4 rounded mb-2 mx-auto w-5/6' />
                <div className='shimmer h-4 rounded mb-2 mx-auto w-2/3' />
                <div className='shimmer h-4 rounded mx-auto w-1/3 mt-auto' />
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
