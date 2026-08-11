import { useState, useEffect } from 'react';

export const useScrollLock = (isOpen) => {
  useEffect(() => {
    if (isOpen) {
      // Guarda la posición actual del scroll
      const scrollPosition = window.pageYOffset;
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollPosition}px`;
      document.body.style.width = '100%';
    } else {
      // Restaura el scroll
      const scrollPosition = document.body.style.top;
      document.body.style.removeProperty('overflow');
      document.body.style.removeProperty('position');
      document.body.style.removeProperty('top');
      document.body.style.removeProperty('width');
      if (scrollPosition) {
        window.scrollTo(0, parseInt(scrollPosition || '0', 10) * -1);
      }
    }
  }, [isOpen]);

    const [scrolled, setScrolled] = useState(false);
    const [prevScrollPos, setPrevScrollPos] = useState(0);
  
    useEffect(() => {
      const handleScroll = () => {
        const currentScrollPos = window.scrollY;
  
        // Ocultar el menú superior al hacer scroll hacia abajo
        currentScrollPos > prevScrollPos && currentScrollPos > 50 ? setScrolled(true) : setScrolled(false);
  
        setPrevScrollPos(currentScrollPos);
      };
  
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, [prevScrollPos]);

    return {
      isOpen,
      scrolled,
      scrollToTop: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
    };
};
