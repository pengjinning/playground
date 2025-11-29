import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { IntlProvider, useIntl } from 'react-intl'
import './App.css'
import {
  defaultLocale,
  downloadUrl,
  githubUrl,
  localeOptions,
  paypalUrl,
  type Locale,
} from './data/siteContent'
import { messagesByLocale } from './locales'

type Theme = 'light' | 'dark'

type FormState = {
  name: string
  email: string
  company: string
  role: string
  stack: string
  pages: string
  message: string
}

const LOCALE_STORAGE_KEY = 'admin-clone-locale'
const THEME_STORAGE_KEY = 'admin-clone-theme'

const navLinkConfig = [
  { href: '#features', labelId: 'nav.features' },
  { href: '#workflow', labelId: 'nav.workflow' },
  { href: '#resources', labelId: 'nav.resources' },
  { href: '#contact', labelId: 'nav.contact' },
] as const

const heroStatKeys = ['time', 'ui', 'stack'] as const
const installStepIds = ['install.steps.0', 'install.steps.1', 'install.steps.2', 'install.steps.3', 'install.steps.4'] as const
const featureKeys = ['analysis', 'menu', 'autopilot', 'codegen', 'export', 'history'] as const
const workflowStepKeys = ['analyze', 'detectNav', 'autopilot', 'export', 'run'] as const
const demoShotKeys = ['popup', 'menu', 'export'] as const
const useCaseKeys = ['product', 'frontend', 'delivery'] as const
const techExtensionKeys = ['tech.extension.0', 'tech.extension.1', 'tech.extension.2'] as const
const techRuntimeKeys = ['tech.runtime.0', 'tech.runtime.1', 'tech.runtime.2'] as const
const techSourceKeys = ['tech.compat.sources.0', 'tech.compat.sources.1', 'tech.compat.sources.2'] as const
const techOutputKeys = ['tech.compat.output.0', 'tech.compat.output.1', 'tech.compat.output.2'] as const
const leadRoleIds = ['lead.roles.0', 'lead.roles.1', 'lead.roles.2', 'lead.roles.3'] as const
const leadStackIds = ['lead.stacks.0', 'lead.stacks.1', 'lead.stacks.2', 'lead.stacks.3'] as const
const leadPageRangeIds = ['lead.pageRanges.0', 'lead.pageRanges.1', 'lead.pageRanges.2', 'lead.pageRanges.3'] as const
const contactItemKeys = ['email', 'wechat', 'feishu'] as const
const resourceItems = [
  { key: 'repo', href: githubUrl },
  { key: 'sample', href: downloadUrl },
  { key: 'faq', href: '#faq' },
] as const
const faqKeys = ['zip', 'data', 'frameworks', 'updates'] as const
const heroVisualLineIds = ['hero.visual.line1', 'hero.visual.line2', 'hero.visual.line3'] as const

const buildInitialFormState = (): FormState => ({
  name: '',
  email: '',
  company: '',
  role: leadRoleIds[0],
  stack: leadStackIds[0],
  pages: leadPageRangeIds[0],
  message: '',
})

function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === 'undefined') return defaultLocale
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY) as Locale | null
    return stored ?? defaultLocale
  })

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  }, [locale])

  const messages = messagesByLocale[locale] ?? messagesByLocale[defaultLocale]

  return (
    <IntlProvider locale={locale} messages={messages} defaultLocale={defaultLocale}>
      <AppContent locale={locale} onLocaleChange={setLocale} />
    </IntlProvider>
  )
}

type AppContentProps = {
  locale: Locale
  onLocaleChange: (value: Locale) => void
}

function AppContent({ locale, onLocaleChange }: AppContentProps) {
  const intl = useIntl()
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'light'
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY) as Theme | null
    return stored ?? 'light'
  })
  const [formData, setFormData] = useState<FormState>(buildInitialFormState)
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    document.body.setAttribute('data-theme', theme)
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  useEffect(() => {
    setFormData(buildInitialFormState())
    setFormStatus('idle')
    setError(null)
  }, [locale])

  const handleThemeToggle = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const handleChange = (field: keyof FormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    if (!formData.name || !formData.email) {
      setError(intl.formatMessage({ id: 'lead.errorMissing' }))
      return
    }

    setFormStatus('submitting')
    setTimeout(() => {
      console.table(formData)
      setFormStatus('success')
      setFormData(buildInitialFormState())
    }, 900)
  }

  const formatMessage = (id: string) => intl.formatMessage({ id })
  const themeLabel = formatMessage('controls.theme.label')
  const themeLight = formatMessage('controls.theme.light')
  const themeDark = formatMessage('controls.theme.dark')
  const languageLabel = formatMessage('controls.language')

  return (
    <div className="page">
      <header className="nav-bar">
        <div className="logo-group">
          <span className="logo-mark">AC</span>
          <div>
            <p className="logo-title">Admin Clone</p>
            <p className="logo-sub">{formatMessage('hero.badge')}</p>
          </div>
        </div>
        <nav>
          {navLinkConfig.map((link) => (
            <a key={link.href} href={link.href}>
              {formatMessage(link.labelId)}
            </a>
          ))}
        </nav>
        <div className="nav-cta">
          <div className="nav-controls">
            <select
              className="language-select"
              value={locale}
              aria-label={languageLabel}
              onChange={(event) => onLocaleChange(event.target.value as Locale)}
            >
              {localeOptions.map((option: { value: Locale; label: string }) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="ghost theme-toggle"
              aria-label={themeLabel}
              onClick={handleThemeToggle}
            >
              {theme === 'dark' ? `🌙 ${themeDark}` : `☀️ ${themeLight}`}
            </button>
          </div>
          <a className="ghost" href={githubUrl} target="_blank" rel="noreferrer">
            {formatMessage('hero.secondaryCta')}
          </a>
          <a className="primary" href={downloadUrl} download>
            {formatMessage('hero.primaryCta')}
          </a>
        </div>
      </header>

      <main>
        <section id="hero" className="section hero">
          <div className="hero-copy">
            <p className="badge">{formatMessage('hero.badge')}</p>
            <h1>
              {formatMessage('hero.title')}
              <span>{formatMessage('hero.highlight')}</span>
            </h1>
            <p className="lead">{formatMessage('hero.lead')}</p>
            <div className="hero-actions">
              <a className="primary" href={downloadUrl} download>
                {formatMessage('hero.primaryCta')}
              </a>
              <a className="secondary" href={githubUrl} target="_blank" rel="noreferrer">
                {formatMessage('hero.secondaryCta')}
              </a>
            </div>
            <div className="stats-row">
              {heroStatKeys.map((key) => (
                <div key={key} className="stat-card">
                  <p className="stat-value">{formatMessage(`hero.stats.${key}.value`)}</p>
                  <p className="stat-label">{formatMessage(`hero.stats.${key}.label`)}</p>
                  <p className="stat-desc">{formatMessage(`hero.stats.${key}.description`)}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div className="gradient-card">
              <p className="label">{formatMessage('hero.visual.label')}</p>
              <h3>{formatMessage('hero.visual.title')}</h3>
              <ul>
                {heroVisualLineIds.map((lineId) => (
                  <li key={lineId}>{formatMessage(lineId)}</li>
                ))}
              </ul>
              <div className="status-pill">{formatMessage('hero.visual.status')}</div>
            </div>
          </div>
        </section>

        <section id="install" className="section install">
          <div>
            <p className="section-label">{formatMessage('install.sectionLabel')}</p>
            <h2>{formatMessage('install.heading')}</h2>
            <p>{formatMessage('install.description')}</p>
            <ol>
              {installStepIds.map((stepId, index) => (
                <li key={stepId}>
                  <span className="step-index">{index + 1}</span>
                  <span>{formatMessage(stepId)}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="download-card">
            <p>{formatMessage('install.latestTag')}</p>
            <h3>{formatMessage('install.cardTitle')}</h3>
            <p>{formatMessage('install.cardDescription')}</p>
            <a className="primary" href={downloadUrl} download>
              {formatMessage('install.primaryCta')}
            </a>
            <p className="hint">{formatMessage('install.note')}</p>
          </div>
        </section>

        <section id="features" className="section">
          <div className="section-heading">
            <p className="section-label">{formatMessage('features.section.label')}</p>
            <h2>{formatMessage('features.section.heading')}</h2>
            <p>{formatMessage('features.section.description')}</p>
          </div>
          <div className="feature-grid">
            {featureKeys.map((key) => (
              <article key={key} className="feature-card">
                <span className="tag">{formatMessage(`features.items.${key}.tag`)}</span>
                <h3>{formatMessage(`features.items.${key}.title`)}</h3>
                <p>{formatMessage(`features.items.${key}.subtitle`)}</p>
                <p className="metric">{formatMessage(`features.items.${key}.metric`)}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="workflow" className="section">
          <div className="section-heading">
            <p className="section-label">{formatMessage('workflow.section.label')}</p>
            <h2>{formatMessage('workflow.section.heading')}</h2>
            <p>{formatMessage('workflow.section.description')}</p>
          </div>
          <div className="timeline">
            {workflowStepKeys.map((key, index) => (
              <div key={key} className="timeline-card">
                <span className="timeline-index">{index + 1}</span>
                <div>
                  <div className="timeline-head">
                    <h3>{formatMessage(`workflow.steps.${key}.title`)}</h3>
                    <span>{formatMessage(`workflow.steps.${key}.duration`)}</span>
                  </div>
                  <p>{formatMessage(`workflow.steps.${key}.description`)}</p>
                  <p className="hint">{formatMessage(`workflow.steps.${key}.automation`)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section demo">
          <div className="section-heading">
            <p className="section-label">{formatMessage('demo.section.label')}</p>
            <h2>{formatMessage('demo.section.heading')}</h2>
            <p>{formatMessage('demo.section.description')}</p>
          </div>
          <div className="demo-grid">
            {demoShotKeys.map((key) => (
              <div key={key} className="demo-card">
                <div className="demo-visual" aria-hidden="true" />
                <h3>{formatMessage(`demo.shots.${key}.title`)}</h3>
                <p>{formatMessage(`demo.shots.${key}.caption`)}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="split">
            <div>
              <p className="section-label">{formatMessage('usecases.section.label')}</p>
              <h2>{formatMessage('usecases.section.heading')}</h2>
              <div className="usecase-list">
                {useCaseKeys.map((key) => (
                  <article key={key}>
                    <h3>{formatMessage(`usecases.${key}.title`)}</h3>
                    <p className="pain">{formatMessage(`usecases.${key}.pain`)}</p>
                    <p>{formatMessage(`usecases.${key}.gain`)}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="tech-card">
              <p className="section-label">{formatMessage('tech.section.label')}</p>
              <h2>{formatMessage('tech.section.heading')}</h2>
              <p>{formatMessage('tech.section.description')}</p>
              <div className="tech-columns">
                <div>
                  <h4>{formatMessage('tech.columns.extension')}</h4>
                  <ul>
                    {techExtensionKeys.map((key) => (
                      <li key={key}>{formatMessage(key)}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>{formatMessage('tech.columns.runtime')}</h4>
                  <ul>
                    {techRuntimeKeys.map((key) => (
                      <li key={key}>{formatMessage(key)}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="compat">
                <div>
                  <p>{formatMessage('tech.compat.sourcesLabel')}</p>
                  <strong>{techSourceKeys.map((key) => formatMessage(key)).join(' · ')}</strong>
                </div>
                <div>
                  <p>{formatMessage('tech.compat.outputLabel')}</p>
                  <strong>{techOutputKeys.map((key) => formatMessage(key)).join(' · ')}</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section leadform" id="contact">
          <div className="section-heading">
            <p className="section-label">{formatMessage('lead.sectionLabel')}</p>
            <h2>{formatMessage('lead.heading')}</h2>
            <p>{formatMessage('lead.description')}</p>
          </div>
          <div className="lead-grid">
            <form className="lead-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>
                  {formatMessage('lead.fields.name.label')}
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder={formatMessage('lead.fields.name.placeholder')}
                  />
                </label>
                <label>
                  {formatMessage('lead.fields.email.label')}
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder={formatMessage('lead.fields.email.placeholder')}
                  />
                </label>
              </div>
              <div className="form-row">
                <label>
                  {formatMessage('lead.fields.company.label')}
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                    placeholder={formatMessage('lead.fields.company.placeholder')}
                  />
                </label>
                <label>
                  {formatMessage('lead.fields.role.label')}
                  <select value={formData.role} onChange={(e) => handleChange('role', e.target.value)}>
                    {leadRoleIds.map((id) => (
                      <option key={id} value={id}>
                        {formatMessage(id)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="form-row">
                <label>
                  {formatMessage('lead.fields.stack.label')}
                  <select value={formData.stack} onChange={(e) => handleChange('stack', e.target.value)}>
                    {leadStackIds.map((id) => (
                      <option key={id} value={id}>
                        {formatMessage(id)}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  {formatMessage('lead.fields.pages.label')}
                  <select value={formData.pages} onChange={(e) => handleChange('pages', e.target.value)}>
                    {leadPageRangeIds.map((id) => (
                      <option key={id} value={id}>
                        {formatMessage(id)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                {formatMessage('lead.fields.message.label')}
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder={formatMessage('lead.fields.message.placeholder')}
                />
              </label>
              {error && <p className="error">{error}</p>}
              <button className="primary" type="submit" disabled={formStatus === 'submitting'}>
                {formStatus === 'submitting'
                  ? formatMessage('lead.submitting')
                  : formatMessage('lead.submit')}
              </button>
              <p className="privacy">{formatMessage('lead.privacy')}</p>
              <p className="success" aria-live="polite">
                {formStatus === 'success' && formatMessage('lead.success')}
              </p>
            </form>
            <div className="contact-card">
              <h3>{formatMessage('contact.heading')}</h3>
              <p>{formatMessage('contact.body')}</p>
              <ul>
                {contactItemKeys.map((key) => (
                  <li key={key}>
                    <span>{formatMessage(`contact.items.${key}.label`)}</span>
                    <strong>{formatMessage(`contact.items.${key}.value`)}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="resources" className="section resources">
          <div className="section-heading">
            <p className="section-label">{formatMessage('resources.section.label')}</p>
            <h2>{formatMessage('resources.section.heading')}</h2>
          </div>
          <div className="resource-grid">
            {resourceItems.map((item) => (
              <article key={item.key} className="resource-card">
                <h3>{formatMessage(`resources.${item.key}.title`)}</h3>
                <p>{formatMessage(`resources.${item.key}.description`)}</p>
                <a
                  href={item.href}
                  target={item.href.startsWith('#') ? '_self' : '_blank'}
                  rel="noreferrer"
                >
                  {formatMessage(`resources.${item.key}.action`)}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="section faq">
          <div className="section-heading">
            <p className="section-label">{formatMessage('faq.section.label')}</p>
            <h2>{formatMessage('faq.section.heading')}</h2>
          </div>
          <div className="faq-list">
            {faqKeys.map((key) => (
              <details key={key}>
                <summary>{formatMessage(`faq.items.${key}.question`)}</summary>
                <p>{formatMessage(`faq.items.${key}.answer`)}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section final-cta">
          <div>
            <p className="section-label">{formatMessage('cta.final.label')}</p>
            <h2>{formatMessage('cta.final.heading')}</h2>
          </div>
          <div className="hero-actions">
            <a className="primary" href={downloadUrl} download>
              {formatMessage('cta.final.primary')}
            </a>
            <a className="secondary" href={paypalUrl} target="_blank" rel="noreferrer">
              {formatMessage('cta.final.paypal')}
            </a>
            <a className="secondary" href="#contact">
              {formatMessage('cta.final.secondary')}
            </a>
          </div>
        </section>
      </main>

      <footer>
        <p>{formatMessage('footer.copy')}</p>
        <p>{formatMessage('footer.meta')}</p>
      </footer>
    </div>
  )
}

export default App
