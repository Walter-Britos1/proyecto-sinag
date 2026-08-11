import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { getValidationSchema } from '@/utils/validationSchema';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslation } from 'react-i18next';
import emailjs from 'emailjs-com';

export const useContactForm = () => {
  // Estado para reCAPTCHA
  const [captchaValue, setCaptchaValue] = useState(null);
  const [recaptchaRef, setRecaptchaRef] = useState(null);

  const { t } = useTranslation();

  const validationSchema = getValidationSchema(t);


  // Configurar React Hook Form con Yup
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  // Manejar el cambio del reCAPTCHA
  const handleCaptchaChange = (value) => {
    setCaptchaValue(value);
  };

  const resetCaptcha = () => {
    if (recaptchaRef) {
      recaptchaRef.reset();
    }
    setCaptchaValue(null);
  };

  // Función para enviar el formulario
  const onSubmit = async (data) => {
    // Primero, verificamos que el reCAPTCHA se haya completado
    !captchaValue ? (toast.error(t('Please, complete the reCAPTCHA'))) : null;

    try {
      // Llamada a EmailJS para enviar el formulario usando las variables de entorno
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: data.name,
          website: data.website,
          email: data.email,
          phone: data.phone,
          service: data.service,
          message: data.message,
          'g-recaptcha-response': captchaValue,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      // Si el envío es exitoso, mostramos un mensaje de éxito
      toast.success(t('Message sent successfully!'));

      // Limpiar el formulario después del envío incluyendo el reCAPTCHA
      reset();
      resetCaptcha();
    } catch (error) {
      toast.error('Ocurrió un error al enviar el mensaje. Inténtalo de nuevo.');
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    handleCaptchaChange,
    captchaValue,
    setRecaptchaRef,
  };
};
