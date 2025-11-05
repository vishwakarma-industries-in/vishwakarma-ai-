import { useAuth } from '../context/AuthContext';

interface Translations {
  [key: string]: {
    en: string;
    hi: string;
    hinglish: string;
  };
}

const translations: Translations = {
  'good_morning': {
    en: 'Good morning',
    hi: 'सुप्रभात',
    hinglish: 'Good morning'
  },
  'good_afternoon': {
    en: 'Good afternoon',
    hi: 'नमस्कार',
    hinglish: 'Good afternoon'
  },
  'good_evening': {
    en: 'Good evening',
    hi: 'शुभ संध्या',
    hinglish: 'Good evening'
  },
  'what_can_i_help': {
    en: 'What can I help you with today?',
    hi: 'आज मैं आपकी किस प्रकार सहायता कर सकता हूँ?',
    hinglish: 'Aaj main aapki kaise help kar sakta hun?'
  },
  'ask_anything': {
    en: 'Ask anything',
    hi: 'कुछ भी पूछें',
    hinglish: 'Kuch bhi poochiye'
  },
  'write_first_draft': {
    en: 'Write a first draft',
    hi: 'पहला मसौदा लिखें',
    hinglish: 'Pehla draft likhiye'
  },
  'get_advice': {
    en: 'Get advice',
    hi: 'सलाह लें',
    hinglish: 'Advice chahiye'
  },
  'learn_something_new': {
    en: 'Learn something new',
    hi: 'कुछ नया सीखें',
    hinglish: 'Kuch naya sikhiye'
  },
  'create_image': {
    en: 'Create an image',
    hi: 'छवि बनाएं',
    hinglish: 'Image banayiye'
  },
  'make_plan': {
    en: 'Make a plan',
    hi: 'योजना बनाएं',
    hinglish: 'Plan banayiye'
  },
  'brainstorm_ideas': {
    en: 'Brainstorm ideas',
    hi: 'विचार मंथन करें',
    hinglish: 'Ideas brainstorm kariye'
  },
  'practice_language': {
    en: 'Practice a language',
    hi: 'भाषा का अभ्यास करें',
    hinglish: 'Language practice kariye'
  },
  'take_quiz': {
    en: 'Take a quiz',
    hi: 'प्रश्नोत्तरी लें',
    hinglish: 'Quiz liye'
  },
  'login': {
    en: 'Login',
    hi: 'लॉगिन',
    hinglish: 'Login'
  },
  'signup': {
    en: 'Sign Up',
    hi: 'साइन अप',
    hinglish: 'Sign Up'
  },
  'email': {
    en: 'Email',
    hi: 'ईमेल',
    hinglish: 'Email'
  },
  'password': {
    en: 'Password',
    hi: 'पासवर्ड',
    hinglish: 'Password'
  },
  'username': {
    en: 'Username',
    hi: 'उपयोगकर्ता नाम',
    hinglish: 'Username'
  }
};

export const useTranslation = () => {
  const { user } = useAuth();
  const language = user?.preferences?.language || 'en';

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  const getGreeting = (): string => {
    const hour = new Date().getHours();
    if (hour < 12) return t('good_morning');
    if (hour < 17) return t('good_afternoon');
    return t('good_evening');
  };

  return { t, getGreeting };
};