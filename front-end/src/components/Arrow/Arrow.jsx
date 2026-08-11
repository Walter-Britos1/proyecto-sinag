import styles from './Arrow.module.css';

export default function Arrow({ color = 'white' }) {
  return (
    <div className='mt-8 flex justify-center w-20 h-20'>
      <style>{`
        :root {
          --arrow-color: ${color};
        }
      `}</style>
      <div className={`absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2 ${styles.arrows}`}>
        <div className={`absolute w-[30%] h-[30%] gap-5 border-l-4 border-b-4 opacity-0 ${styles['animate-arrow-1']}`}></div>
        <div className={`absolute w-[30%] h-[30%] border-l-4 border-b-4 opacity-0 ${styles['animate-arrow-2']}`}></div>
      </div>
    </div>
  );
}