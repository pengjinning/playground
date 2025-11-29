import type { Locale } from '../data/siteContent'
import enMessages from './en'
import zhCNMessages from './zh-CN'
import zhTWMessages from './zh-TW'

export const messagesByLocale: Record<Locale, Record<string, string>> = {
  en: enMessages,
  'zh-CN': zhCNMessages,
  'zh-TW': zhTWMessages,
}
