import { lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Footer from '@/components/Footer/Footer';
import BackToTopButton from '@/components/BackToTopButton/BackToTopButton';
import 'react-toastify/dist/ReactToastify.css';

// Carga dinámica de vistas con lazy
const Home = lazy(() => import('@/views/Home/Home'));
const AboutUs = lazy(() => import('@/views/AboutUs/AboutUs'));
const WebDevelopment = lazy(() =>
  import('@/views/WebDevelopment/WebDevelopment')
);
const Ecommerce = lazy(() => import('@/views/Ecommerce/Ecommerce'));
const ApplicationDevelopment = lazy(() =>
  import('@/views/ApplicationDevelopment/ApplicationDevelopment')
);
const SoftwareDevelopment = lazy(() =>
  import('@/views/SoftwareDevelopment/SoftwareDevelopment')
);
const Marketing = lazy(() => import('@/views/Marketing/Marketing'));
const Plan360 = lazy(() => import('@/views/Plan360/Plan360'));
const Contact = lazy(() => import('@/views/Contact/Contact'));
const NotFound = lazy(() => import('@/views/NotFound/NotFound'));

export default function App() {
  return (
    <>
      <ToastContainer
        position='top-right'
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme='light'
      />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/sinag-sobre-nosotros' element={<AboutUs />} />
        <Route path='/sinag-desarrollo-web' element={<WebDevelopment />} />
        <Route path='/sinag-desarrollo-ecommerce' element={<Ecommerce />} />
        <Route
          path='/sinag-desarrollo-aplicaciones'
          element={<ApplicationDevelopment />}
        />
        <Route
          path='/sinag-desarrollo-software'
          element={<SoftwareDevelopment />}
        />
        <Route path='/sinag-marketing-digital' element={<Marketing />} />
        <Route path='/sinag-plan360' element={<Plan360 />} />
        <Route path='/sinag-contacto' element={<Contact />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
      <BackToTopButton />
      <Footer />
    </>
  );
}
