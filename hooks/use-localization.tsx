
import i18n from '@/lib/i18n';
import { I18n } from 'i18n-js'
import { createContext, useContext, useMemo, useState } from 'react';


interface LocalizationContextType {
    t: I18n['t'];
    locale: string;
    setLocale: (locale: string) => void;
}


const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined)




export function useLocalization() {
    const context = useContext(LocalizationContext);
    if (!context) {
        throw new Error('useLocalization must be used within a LocalizationProvider');
    }
    return context;
}



export function Localizationprovider({ children }: { children: React.ReactNode }) {
    const [locale, setLocaleState] = useState(i18n.locale)

    const setLocale = (newLocale: string) => {
        console.log('locale called')
        i18n.locale = newLocale;
        setLocaleState(newLocale);
    };


    const t = useMemo(() => i18n.t.bind(i18n), [locale]);


    return (
        <LocalizationContext.Provider value={{ t, locale, setLocale }}>
            {children}
        </LocalizationContext.Provider>
    )
}
