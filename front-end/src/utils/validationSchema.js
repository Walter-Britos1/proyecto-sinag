import * as Yup from 'yup';

export const getValidationSchema = (t) => Yup.object().shape({
  name: Yup.string()
    .required(t('Enter your full name')),
  email: Yup.string()
    .email(t('Invalid e-mail address'))
    .required(t('E-mail is mandatory')),
  service: Yup.string()
    .required(t('Choose a service for which you wish to contact us')),
  message: Yup.string()
    .min(10, t('The message is very short'))
    .max(500, t('The message is very long'))
    .required(t('Please write your message')),
  phone: Yup.string()
    .matches(/^[0-9]+$/, t('The phone can only contain numbers'))
    .min(10, t('The phone is too short'))
    .max(15, t('The phone is very long'))
    .required(t('Telephone is mandatory')),
});