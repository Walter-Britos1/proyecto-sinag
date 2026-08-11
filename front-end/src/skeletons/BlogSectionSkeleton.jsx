export default function BlogCardSkeleton() {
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
          background-color: #d1d5db;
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

      <div
        className='w-[300px] h-[400px] shadow-lg overflow-hidden bg-white shimmer mx-auto'
      >
        <div className='w-full h-[320px] shimmer' />
        <div
          className='w-full p-4 text-center flex flex-col justify-center'
          style={{ height: 80 }}
        >
          <div className='shimmer h-6 w-3/4 mx-auto rounded' />
        </div>
      </div>
    </>
  );
}
