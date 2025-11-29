export type Locale = 'en' | 'zh-CN' | 'zh-TW'

export const defaultLocale: Locale = 'en'

export const localeOptions: { value: Locale; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'zh-CN', label: '简体中文' },
  { value: 'zh-TW', label: '繁體中文' },
]

export const downloadUrl = 'https://www.weiyuai.cn/download/admin-clone.zip'
export const githubUrl = 'https://github.com/pengjinning/admin-clone'
export const paypalUrl = 'https://www.paypal.com/ncp/payment/ER5SMP2B5USHE'

export type PricingPlanAction = 'download' | 'demo' | 'contact'
export type PricingPlanKey = 'solo' | 'team' | 'enterprise'

export const pricingPlanConfig: Array<{
  key: PricingPlanKey
  action: PricingPlanAction
  highlight?: boolean
}> = [
  { key: 'solo', action: 'download' },
  { key: 'team', action: 'demo', highlight: true },
  { key: 'enterprise', action: 'contact' },
]
