import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const languageMap = {
  Español: 'es',
  English: 'en',
  Portugués: 'pt',
};

const reverseLanguageMap = {
  es: 'Español',
  en: 'English',
  pt: 'Portugués',
};

export const useLanguagesSelector = () => {
  const { i18n } = useTranslation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(reverseLanguageMap[i18n.language] || 'Español');

  // Sincroniza el idioma inicial con i18n
  useEffect(() => {
    const currentLanguage = reverseLanguageMap[i18n.language] || 'Español';
    setSelectedLanguage(currentLanguage);
  }, [i18n.language]);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleLanguageChange = (language) => {
    setSelectedLanguage(language);
    setIsDropdownOpen(false);
    i18n.changeLanguage(languageMap[language]);
  };

  return {
    isDropdownOpen,
    selectedLanguage,
    toggleDropdown,
    handleLanguageChange,
    languageMap,
  };
};
