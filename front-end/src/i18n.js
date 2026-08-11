import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import translationEN from './locales/translationHome/en.json';
import translationES from './locales/translationHome/es.json';
import translationPT from './locales/translationHome/pt.json';
import translationAboutUsEN from './locales/translationAboutUs/en.json';
import translationAboutUsES from './locales/translationAboutUs/es.json';
import translationAboutUsPT from './locales/translationAboutUs/pt.json';
import translationContactEN from './locales/translationContact/en.json';
import translationContactES from './locales/translationContact/es.json';
import translationContactPT from './locales/translationContact/pt.json';
import translationPlan360EN from './locales/translationPlan360/en.json';
import translationPlan360ES from './locales/translationPlan360/es.json';
import translationPlan360PT from './locales/translationPlan360/pt.json';
import translationWebDevelopmentEN from './locales/translationWebDevelopment/en.json';
import translationWebDevelopmentES from './locales/translationWebDevelopment/es.json';
import translationWebDevelopmentPT from './locales/translationWebDevelopment/pt.json';
import translationEcommerceEN from './locales/translationEcommerce/en.json';
import translationEcommerceES from './locales/translationEcommerce/es.json';
import translationEcommercePT from './locales/translationEcommerce/pt.json';
import translationAplicationDevelopmentEN from './locales/translationAplicationDevelopment/en.json';
import translationAplicationDevelopmentES from './locales/translationAplicationDevelopment/es.json';
import translationAplicationDevelopmentPT from './locales/translationAplicationDevelopment/pt.json';
import translationSoftwareDevelopmentEN from './locales/translationSoftwareDevelopment/en.json';
import translationSoftwareDevelopmentES from './locales/translationSoftwareDevelopment/es.json';
import translationSoftwareDevelopmentPT from './locales/translationSoftwareDevelopment/pt.json';
import translationMarketingEN from './locales/translationMarketing/en.json';
import translationMarketingES from './locales/translationMarketing/es.json';
import translationMarketingPT from './locales/translationMarketing/pt.json';

const resources = {
  en: {
    translation: translationEN,
    aboutUs: translationAboutUsEN,
    contact: translationContactEN,
    plan360: translationPlan360EN,
    webDevelopment: translationWebDevelopmentEN,
    ecommerce: translationEcommerceEN,
    applicationDevelopment: translationAplicationDevelopmentEN,
    softwareDevelopment: translationSoftwareDevelopmentEN,
    marketing: translationMarketingEN,
  },
  es: {
    translation: translationES,
    aboutUs: translationAboutUsES,
    contact: translationContactES,
    plan360: translationPlan360ES,
    webDevelopment: translationWebDevelopmentES,
    ecommerce: translationEcommerceES,
    applicationDevelopment: translationAplicationDevelopmentES,
    softwareDevelopment: translationSoftwareDevelopmentES,
    marketing: translationMarketingES,
  },
  pt: {
    translation: translationPT,
    aboutUs: translationAboutUsPT,
    contact: translationContactPT,
    plan360: translationPlan360PT,
    webDevelopment: translationWebDevelopmentPT,
    ecommerce: translationEcommercePT,
    applicationDevelopment: translationAplicationDevelopmentPT,
    softwareDevelopment: translationSoftwareDevelopmentPT,
    marketing: translationMarketingPT,
  },
};

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    resources,
    fallbackLng: 'es', // Establecer español como idioma por defecto
    debug: true,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;