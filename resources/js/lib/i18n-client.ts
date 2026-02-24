import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import de from '@/locales/de.json';
import en from '@/locales/en.json';
import ru from '@/locales/ru.json';
import srLatn from '@/locales/sr_Latn.json';

void i18n.use(initReactI18next).init({
    resources: {
        en: { translation: en },
        sr_Latn: { translation: srLatn },
        de: { translation: de },
        ru: { translation: ru },
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
        escapeValue: false,
    },
    keySeparator: false,
    nsSeparator: false,
});

export default i18n;
