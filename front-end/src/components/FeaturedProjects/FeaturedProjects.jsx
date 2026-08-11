import { useTranslation } from "react-i18next";

export default function FeaturedProjects({ namespace }) {
  const { t } = useTranslation(namespace);

  const projects = t('prj.projects', { returnObjects: true });

  return (
    <section 
      className='pb-12' 
      aria-label={t('Featured Projects', { ns: 'softwareDevelopment' })}
    >
      <h2 className='text-center text-4xl font-bold leading-relaxed border-b-4 border-black border-t-4 mb-8 p-6'>
        {t('Featured Projects', { ns: 'softwareDevelopment' })}
      </h2>
      <div className='flex flex-col md:flex-row justify-center items-center gap-10 mt-10 w-full px-4'>
        {projects.map((project, index) => (
          <article
            key={index}
            className='flex flex-col items-start w-full md:w-[600px] max-w-[90%]'
            aria-label={project.title || `Proyecto destacado ${index + 1}`}
          >
            <div className='flex flex-col justify-between h-[400px]'>
              <figure className='bg-gray-300 w-full h-[300px]'>
                {/* Aquí podés poner una imagen real */}
                <figcaption className='sr-only'>
                  {project.description}
                </figcaption>
              </figure>
              <div className='h-[100px] flex items-center justify-center mt-4 md:mt-0'>
                <p className='text-center mt-2 text-xl p-4 flex items-center justify-center h-full'>
                  {project.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
