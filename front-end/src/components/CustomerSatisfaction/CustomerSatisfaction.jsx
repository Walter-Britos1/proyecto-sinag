import { useTranslation } from 'react-i18next';

function renderStars(percentage) {
  const totalStars = 5;
  const filledStars = Math.round((percentage / 100) * totalStars);
  const stars = Array.from({ length: totalStars }, (_, index) =>
    index < filledStars ? '★' : '☆'
  );
  return stars.join(' ');
}

export default function CustomerSatisfaction({ namespace }) {
  const { t } = useTranslation(namespace);

  const custumer = t('clt.customer', { returnObjects: true });
  
  return (
    <section className='bg-[#fcf484] pb-28' aria-label={t('Customer Testimonials', { ns: 'ecommerce' })}>
      <h2 className='text-start text-4xl font-bold bg-[#f7ea21] py-4 px-12'>
        {t('Customer Testimonials', { ns: 'ecommerce' })}
      </h2>

      <div className='mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-[90%] mx-auto'>
        {custumer.map((customer) => (
          <article
            key={customer.id}
            className='relative h-[265px] flex flex-col bg-black text-white overflow-hidden shadow-[-12px_12px_0px_#f7ea21]'
            aria-label={customer.title}
          >
            <div className='flex flex-col justify-between p-10 h-full'>
              <h3 className='text-2xl font-bold mb-2 text-start'>
                - {customer.title}
              </h3>
              <div className='flex justify-between mt-3'>
                <p className='text-xl text-start' aria-label={`${customer.classification} estrellas`}>
                  {renderStars(parseInt(customer.classification))}
                </p>
                <time className='text-xl text-end' dateTime={customer.date}>
                  {customer.date}
                </time>
              </div>
              <p className='text-xl mt-5'>{customer.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
