
import { I18n } from "i18n-js";
import * as Localization from 'expo-localization'



import en from '@/locales/en.json'
import sr from '@/locales/sr.json'



const i18n = new I18n({
    en,
    sr
});


const userLocales = Localization.getLocales();
const deviceLanguageTag = userLocales[0]?.languageTag;


let initialLocale = 'en';


if (deviceLanguageTag) {
    if (deviceLanguageTag.startsWith('en')) {
        initialLocale = 'en';
    } else if (deviceLanguageTag.startsWith('sr')) {
        initialLocale = 'sr';
    }
}

i18n.locale = initialLocale;
i18n.enableFallback = true;
i18n.defaultLocale = 'en';


export default i18n;
