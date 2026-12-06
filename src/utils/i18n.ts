import { useState, useEffect } from 'react';
import { AppLanguage } from '../types';
import { appStore, applyHtmlLangAndDir } from '../services/store';

import enLocale from '../locales/en.json';
import hiLocale from '../locales/hi.json';
import mrLocale from '../locales/mr.json';
import taLocale from '../locales/ta.json';
import teLocale from '../locales/te.json';
import bnLocale from '../locales/bn.json';
import guLocale from '../locales/gu.json';
import knLocale from '../locales/kn.json';
import paLocale from '../locales/pa.json';
import urLocale from '../locales/ur.json';
import esLocale from '../locales/es.json';
import frLocale from '../locales/fr.json';

export interface LanguageMeta {
  code: AppLanguage;
  label: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES_LIST: LanguageMeta[] = [
  { code: 'en', label: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'hi', label: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr' },
  { code: 'mr', label: 'Marathi', nativeName: 'मराठी', dir: 'ltr' },
  { code: 'ta', label: 'Tamil', nativeName: 'தமிழ்', dir: 'ltr' },
  { code: 'te', label: 'Telugu', nativeName: 'తెలుగు', dir: 'ltr' },
  { code: 'bn', label: 'Bengali', nativeName: 'বাংলা', dir: 'ltr' },
  { code: 'gu', label: 'Gujarati', nativeName: 'ગુજરાતી', dir: 'ltr' },
  { code: 'kn', label: 'Kannada', nativeName: 'ಕನ್ನಡ', dir: 'ltr' },
  { code: 'pa', label: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', dir: 'ltr' },
  { code: 'ur', label: 'Urdu', nativeName: 'اردو', dir: 'rtl' },
  { code: 'es', label: 'Spanish', nativeName: 'Español', dir: 'ltr' },
  { code: 'fr', label: 'French', nativeName: 'Français', dir: 'ltr' }
];

export const LOCALES: Record<AppLanguage, any> = {
  en: enLocale,
  hi: hiLocale,
  mr: mrLocale,
  ta: taLocale,
  te: teLocale,
  bn: bnLocale,
  gu: guLocale,
  kn: knLocale,
  pa: paLocale,
  ur: urLocale,
  es: esLocale,
  fr: frLocale
};

// Flatten helper to produce 1-D dictionary of both dotted paths ("landing.headline") and simple leaf keys ("headline")
function flattenLocale(obj: any, prefix = '', res: Record<string, string> = {}): Record<string, string> {
  if (!obj || typeof obj !== 'object') return res;
  for (const key of Object.keys(obj)) {
    const val = obj[key];
    const newKey = prefix ? `${prefix}.${key}` : key;
    if (typeof val === 'object' && val !== null && !Array.isArray(val)) {
      flattenLocale(val, newKey, res);
    } else if (typeof val === 'string') {
      res[newKey] = val;
      // Also register leaf key if not already defined for flat access
      if (!res[key]) {
        res[key] = val;
      }
    }
  }
  return res;
}

// Flat dictionaries for fast lookup across all 12 languages
export const TRANSLATIONS: Record<AppLanguage, Record<string, string>> = {
  en: flattenLocale(enLocale),
  hi: flattenLocale(hiLocale),
  mr: flattenLocale(mrLocale),
  ta: flattenLocale(taLocale),
  te: flattenLocale(teLocale),
  bn: flattenLocale(bnLocale),
  gu: flattenLocale(guLocale),
  kn: flattenLocale(knLocale),
  pa: flattenLocale(paLocale),
  ur: flattenLocale(urLocale),
  es: flattenLocale(esLocale),
  fr: flattenLocale(frLocale)
};

/**
 * Resolves a translation string for a given language and key.
 * Supports:
 * - Nested dot-paths: t('landing.headline'), t('delivery.pickupLocation')
 * - Flat keys: t('bookNewDelivery'), t('REQUESTED')
 * - Parameter substitution: t('welcomeUser', { name: 'Suresh' })
 * - Fallbacks to English, then to specified fallback or key
 */
/**
 * Resolves a translation string for a given language and key.
 * Supports:
 * - Nested dot-paths: t('landing.headline'), t('delivery.pickupLocation')
 * - Flat keys: t('welcome'), t('REQUESTED')
 * - Parameter substitution: t('welcome', { name: 'Shagun Giri' })
 * - Missing key fallback to English with console.warn
 */
export function getTranslation(
  lang: AppLanguage = 'en',
  key: string,
  fallbackOrParams?: string | Record<string, string | number>,
  paramsOrFallback?: Record<string, string | number> | string
): string {
  const currentLang = lang || 'en';
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const enDict = TRANSLATIONS.en;

  let fallback: string | undefined;
  let params: Record<string, string | number> | undefined;

  if (typeof fallbackOrParams === 'string') {
    fallback = fallbackOrParams;
    if (typeof paramsOrFallback === 'object') {
      params = paramsOrFallback;
    }
  } else if (typeof fallbackOrParams === 'object' && fallbackOrParams !== null) {
    params = fallbackOrParams;
    if (typeof paramsOrFallback === 'string') {
      fallback = paramsOrFallback;
    }
  }

  let translation = dict[key];

  // If missing in current language (when not English), log warning and fallback to English
  if (!translation && currentLang !== 'en') {
    if (typeof console !== 'undefined' && console.warn) {
      console.warn(`[i18n] Missing translation for key "${key}" in language "${currentLang}". Falling back to English.`);
    }
    translation = enDict[key];
  }

  if (!translation) {
    translation = fallback || key;
  }

  if (params && typeof translation === 'string') {
    for (const pKey of Object.keys(params)) {
      const val = String(params[pKey] ?? '');
      translation = translation.replace(new RegExp(`{{\\s*${pKey}\\s*}}`, 'g'), val);
      translation = translation.replace(new RegExp(`{${pKey}}`, 'g'), val);
    }
  }

  return translation;
}

/**
 * Universal translation helper `t(key, params?, fallback?)`
 * Resolves current language from appStore if not explicitly provided.
 */
export function t(
  key: string,
  paramsOrFallback?: Record<string, string | number> | string,
  fallbackOrParams?: string | Record<string, string | number>,
  explicitLang?: AppLanguage
): string {
  const currentLang = explicitLang || appStore.getState().currentLanguage || appStore.getState().language || 'en';
  return getTranslation(currentLang, key, paramsOrFallback, fallbackOrParams);
}

/**
 * Reactive React hook for translations in components
 */
export function useTranslation() {
  const [currentLang, setCurrentLang] = useState<AppLanguage>(
    () => appStore.getState().currentLanguage || appStore.getState().language || 'en'
  );

  useEffect(() => {
    const unsub = appStore.subscribe(() => {
      const state = appStore.getState();
      const effectiveLang = state.currentLanguage || state.language || 'en';
      if (effectiveLang !== currentLang) {
        setCurrentLang(effectiveLang);
      }
    });
    return () => unsub();
  }, [currentLang]);

  const translate = (
    key: string,
    paramsOrFallback?: Record<string, string | number> | string,
    fallbackOrParams?: string | Record<string, string | number>
  ) => {
    return getTranslation(currentLang, key, paramsOrFallback, fallbackOrParams);
  };

  const isRtl = currentLang === 'ur';

  return {
    t: translate,
    language: currentLang,
    dir: isRtl ? 'rtl' : 'ltr',
    isRtl,
    setLanguage: (lang: AppLanguage) => {
      appStore.setLanguage(lang);
      applyHtmlLangAndDir(lang);
    },
    languages: SUPPORTED_LANGUAGES_LIST
  };
}

/**
 * STEP 6 Proof: Dev check utility to audit missing keys across all 12 languages
 */
export function checkMissingTranslations(): Record<string, { totalKeys: number; missingKeys: string[]; coverage: string }> {
  const enKeys = Object.keys(TRANSLATIONS.en || {});
  const results: Record<string, { totalKeys: number; missingKeys: string[]; coverage: string }> = {};

  for (const langMeta of SUPPORTED_LANGUAGES_LIST) {
    const lang = langMeta.code;
    const langDict = TRANSLATIONS[lang] || {};
    const missing: string[] = [];

    for (const key of enKeys) {
      if (!langDict[key] || langDict[key].trim() === '') {
        missing.push(key);
      }
    }

    const matched = enKeys.length - missing.length;
    const coverage = `${((matched / (enKeys.length || 1)) * 100).toFixed(1)}%`;
    results[lang] = {
      totalKeys: enKeys.length,
      missingKeys: missing,
      coverage
    };
  }

  return results;
}

// Expose dev audit tool on window in development
if (typeof window !== 'undefined') {
  (window as any).__checkI18nAudit = checkMissingTranslations;
}

