import { useState, useEffect } from 'react';


export const useTypewriter = (i18n, texts, delay = 100) => {
  const [displayTexts, setDisplayTexts] = useState(Array(texts.length).fill(''));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [shouldReset, setShouldReset] = useState(false);
  const [isRestarting, setIsRestarting] = useState(false);
  const [languageKey, setLanguageKey] = useState(i18n.language);

  useEffect(() => {
    if (languageKey !== i18n.language) {
      setLanguageKey(i18n.language);
      resetAnimation();
    }
  }, [i18n.language, languageKey]);

  useEffect(() => {
    if (!texts.length || shouldReset || isRestarting) return;

    if (currentIndex < texts[activeIndex].length) {
      const timeout = setTimeout(() => {
        setDisplayTexts((prev) => {
          const newTexts = [...prev];
          newTexts[activeIndex] += texts[activeIndex][currentIndex];
          return newTexts;
        });
        setCurrentIndex((prev) => prev + 1);
      }, delay);

      return () => clearTimeout(timeout);
    } else {
      handleComplete();
    }
  }, [currentIndex, texts, activeIndex, delay, shouldReset, isRestarting]);

  const handleComplete = () => {
    if (activeIndex < texts.length - 1) {
      setActiveIndex((prev) => prev + 1);
      setCurrentIndex(0);
    } else {
      setTimeout(() => {
        resetAnimation();
      }, 2000);
    }
  };

  const resetAnimation = () => {
    setShouldReset(true);
    setIsRestarting(true);
    setTimeout(() => {
      setDisplayTexts(Array(texts.length).fill(''));
      setActiveIndex(0);
      setCurrentIndex(0);
      setShouldReset(false);
      setIsRestarting(false);
    }, 100);
  };

  return { displayTexts, activeIndex, shouldReset };
};
