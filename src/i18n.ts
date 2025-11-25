import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Traducciones mínimas
const resources = {
  es: {
    translation: {
      back: "Volver",
      select_language: "Selecciona Idioma",
      change_app_language: "Cambia el idioma de la aplicación",
      language: "Idioma de la Aplicación",
      save_language: "Guardar Idioma",
    },
  },
  en: {
    translation: {
      back: "Back",
      select_language: "Select Language",
      change_app_language: "Change the app language",
      language: "App Language",
      save_language: "Save Language",
    },
  },
  fr: {
    translation: {
      back: "Retour",
      select_language: "Choisir la langue",
      change_app_language: "Changer la langue de l'application",
      language: "Langue de l'application",
      save_language: "Enregistrer la langue",
    },
  },
};

// **Inicialización**
i18n
  .use(initReactI18next) // conecta con React
  .init({
    resources,
    lng: 'es', // idioma por defecto
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });

export default i18n;
