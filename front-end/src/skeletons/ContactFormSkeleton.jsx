export default function ContactFormSkeleton() {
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
          content: "";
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

      <div className="mt-5 mb-10 border-l-[20px] border-r-[20px] border-black w-full lg:w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-black text-white p-6 sm:p-8 w-full lg:w-[100%] mx-auto space-y-6">
          {/* Título */}
          <div className="w-3/4 h-8 rounded shimmer mx-auto" />

          {/* Formulario */}
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 py-4 sm:py-8 sm:px-16">
            {/* Primera columna */}
            <div className="flex flex-col gap-6">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="h-10 bg-gray-300 rounded shimmer"
                />
              ))}
            </div>

            {/* Segunda columna */}
            <div className="flex flex-col gap-6">
              <div className="h-10 bg-gray-300 rounded shimmer" />
              <div className="h-24 bg-gray-300 rounded shimmer" />
            </div>

            {/* reCAPTCHA placeholder */}
            <div
              className="flex justify-center mt-5 ml-16 md:ml-[40em]"
              style={{ transform: 'scale(0.73)', transformOrigin: '0 0' }}
            >
              <div
                className="w-[304px] h-[78px] rounded shimmer"
                style={{ transform: 'scale(0.73)', transformOrigin: '0 0' }}
              />
            </div>

            {/* Botón */}
            <div className="col-span-1 md:col-span-2 flex justify-center md:justify-end mt-4 sm:mt-5">
              <div className="bg-[#f7ea21] w-32 sm:w-36 h-12 sm:h-16 rounded shimmer" />
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
