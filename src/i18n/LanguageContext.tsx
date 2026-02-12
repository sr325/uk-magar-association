import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Language } from '../types'
import { supabase } from '../lib/supabase'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  translations: Record<string, { en: string; np: string }>
  loading: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const defaultTranslations: Record<string, { en: string; np: string }> = {
  'nav.home': { en: 'Home', np: 'गृहपृष्ठ' },
  'nav.events': { en: 'Events', np: 'कार्यक्रमहरू' },
  'nav.about': { en: 'About', np: 'हाम्रोबारे' },
  'nav.about.leadership': { en: 'Leadership', np: 'नेतृत्व' },
  'nav.about.membership': { en: 'Membership', np: 'सदस्यता' },
  'nav.about.history': { en: 'History', np: 'इतिहास' },
  'nav.about.contact': { en: 'Contact', np: 'सम्पर्क' },
  'nav.learn': { en: 'Learn', np: 'सिक्नुहोस्' },
  'nav.learn.language': { en: 'Language', np: 'भाषा' },
  'nav.learn.clothes': { en: 'Clothes', np: 'पोशाक' },
  'nav.news': { en: 'News', np: 'समाचार' },
  'nav.notifications': { en: 'Notifications', np: 'सूचनाहरू' },
  'nav.admin': { en: 'Admin', np: 'प्रशासन' },
  'nav.contact': { en: 'Contact', np: 'सम्पर्क' },
  'home.about_title': { en: 'About Our Community', np: 'हाम्रो समुदायको बारेमा' },
  'home.learn_more': { en: 'Learn More', np: 'थप जान्नुहोस्' },
  'home.become_member': { en: 'Become a Member', np: 'सदस्य बन्नुहोस्' },
  'home.recent_events': { en: 'Recent Events', np: 'हालका कार्यक्रमहरू' },
  'home.view_all_events': { en: 'View All Events', np: 'सबै कार्यक्रमहरू हेर्नुहोस्' },
  'home.volunteering': { en: 'Volunteering Activities', np: 'स्वयंसेवी गतिविधिहरू' },
  'home.get_involved': { en: 'Get Involved', np: 'सहभागी हुनुहोस्' },
  'home.volunteer_with_us': { en: 'Volunteer With Us', np: 'हामीसँग स्वयंसेवा गर्नुहोस्' },
  'about.about_us': { en: 'About Us', np: 'हाम्रोबारे' },
  'about.introduction': { en: 'Introduction', np: 'परिचय' },
  'about.short_history': { en: 'Short History', np: 'संक्षिप्त इतिहास' },
  'about.founders': { en: 'Founders', np: 'संस्थापकहरू' },
  'about.formation': { en: 'Formation', np: 'गठन' },
  'about.vision': { en: 'Our Vision', np: 'हाम्रो दृष्टि' },
  'about.mission': { en: 'Our Mission', np: 'हाम्रो मिसन' },
  'about.objectives': { en: 'Our Objectives', np: 'हाम्रा उद्देश्यहरू' },
  'about.goals': { en: 'Our Goals', np: 'हाम्रा लक्ष्यहरू' },
  'about.membership_fees': { en: 'Membership Fees', np: 'सदस्यता शुल्क' },
  'about.president_message': { en: 'Message from the President', np: 'अध्यक्षको सन्देश' },
  'home.welcome': { en: 'Welcome to UK Magar Association', np: 'बेलायत मगर संघमा स्वागत छ' },
  'home.subtitle': { en: 'Connecting the Magar community across the United Kingdom', np: 'बेलायतभर मगर समुदायलाई जोड्दै' },
  'home.upcoming_events': { en: 'Upcoming Events', np: 'आगामी कार्यक्रमहरू' },
  'home.latest_news': { en: 'Latest News', np: 'ताजा समाचार' },
  'home.view_all': { en: 'View All', np: 'सबै हेर्नुहोस्' },
  'events.title': { en: 'Events', np: 'कार्यक्रमहरू' },
  'events.no_events': { en: 'No upcoming events', np: 'कुनै आगामी कार्यक्रम छैन' },
  'about.leadership_title': { en: 'Our Leadership', np: 'हाम्रो नेतृत्व' },
  'about.membership_title': { en: 'Membership', np: 'सदस्यता' },
  'about.history_title': { en: 'Our History', np: 'हाम्रो इतिहास' },
  'about.contact_title': { en: 'Contact Us', np: 'हामीलाई सम्पर्क गर्नुहोस्' },
  'learn.language_title': { en: 'Learn Magar Language', np: 'मगर भाषा सिक्नुहोस्' },
  'learn.clothes_title': { en: 'Traditional Clothing', np: 'परम्परागत पोशाक' },
  'news.title': { en: 'News', np: 'समाचार' },
  'notifications.title': { en: 'Notifications', np: 'सूचनाहरू' },
  'common.read_more': { en: 'Read More', np: 'थप पढ्नुहोस्' },
  'common.back': { en: 'Back', np: 'पछाडि' },
  'common.loading': { en: 'Loading...', np: 'लोड हुँदैछ...' },
  'common.no_data': { en: 'No data available', np: 'कुनै डाटा उपलब्ध छैन' },
  'footer.copyright': { en: '© 2026 UK Magar Association. All rights reserved.', np: '© २०२६ बेलायत मगर संघ। सर्वाधिकार सुरक्षित।' },
  'footer.tagline': { en: 'Preserving our heritage, building our future', np: 'हाम्रो सम्पदा जोगाउँदै, हाम्रो भविष्य निर्माण गर्दै' },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('ukma-language')
    return (saved === 'np' ? 'np' : 'en') as Language
  })
  const [translations, setTranslations] = useState(defaultTranslations)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTranslations() {
      try {
        const { data, error } = await supabase
          .from('translations')
          .select('key, en, np')

        if (!error && data) {
          const merged = { ...defaultTranslations }
          data.forEach((t: { key: string; en: string; np: string }) => {
            merged[t.key] = { en: t.en, np: t.np }
          })
          setTranslations(merged)
        }
      } catch {
        // Use defaults
      } finally {
        setLoading(false)
      }
    }

    fetchTranslations()
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('ukma-language', lang)
  }

  const t = (key: string): string => {
    const entry = translations[key]
    if (!entry) return key
    return entry[language] || entry.en || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, translations, loading }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useTranslation() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider')
  }
  return context
}
