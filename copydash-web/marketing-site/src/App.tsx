import { useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'
import {
  contactChannels,
  demoShots,
  downloadUrl,
  featureHighlights,
  faqItems,
  installSteps,
  pricingPlans,
  resources,
  summaryStats,
  techStack,
  useCases,
  workflowSteps,
} from './data/siteContent'

const navLinks = [
  { href: '#features', label: '功能亮点' },
  { href: '#workflow', label: '工作流' },
  { href: '#pricing', label: '定价' },
  { href: '#resources', label: '资源&FAQ' },
  { href: '#contact', label: '联系' },
]

const initialFormState = {
  name: '',
  email: '',
  company: '',
  role: '产品经理',
  stack: 'Ant Design',
  pages: '50-100 页',
  message: '',
}

function App() {
  const [formData, setFormData] = useState(initialFormState)
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [error, setError] = useState<string | null>(null)

  const handleChange = (
    field: keyof typeof initialFormState,
    value: string,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    if (!formData.name || !formData.email) {
      setError('请输入姓名与邮箱，方便我们联系您。')
      return
    }

    setFormStatus('submitting')

    setTimeout(() => {
      // 这里可以替换为真实的表单服务，例如 Formspree / 自建 API
      console.table(formData)
      setFormStatus('success')
      setFormData(initialFormState)
    }, 900)
  }

  return (
    <div className="page">
      <header className="nav-bar">
        <div className="logo-group">
          <span className="logo-mark">AC</span>
          <div>
            <p className="logo-title">Admin Clone</p>
            <p className="logo-sub">Chrome 扩展 · 自动生成后台代码</p>
          </div>
        </div>
        <nav>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="nav-cta">
          <a className="ghost" href="https://github.com/ningjinpeng/admin-clone" target="_blank" rel="noreferrer">
            查看源码
          </a>
          <a className="primary" href={downloadUrl} download>
            下载 ZIP
          </a>
        </div>
      </header>

      <main>
        <section id="hero" className="section hero">
          <div className="hero-copy">
            <p className="badge">分析管理后台 -&gt; 自动导出 React + Ant Design + Vite</p>
            <h1>
              几分钟复制任何管理后台
              <span>，一键生成可运行的 React + Antd 项目</span>
            </h1>
            <p className="lead">
              Admin Clone Chrome 扩展可识别 DOM、菜单和交互路径，自动遍历页面并导出完整 Vite 工程。无需等待前端排期，产品/运营/交付团队都能快速拿到上线级代码。
            </p>
            <div className="hero-actions">
              <a className="primary" href={downloadUrl} download>
                ⬇️ 立即下载 ZIP
              </a>
              <a
                className="secondary"
                href="https://github.com/ningjinpeng/admin-clone"
                target="_blank"
                rel="noreferrer"
              >
                查看 README
              </a>
            </div>
            <div className="stats-row">
              {summaryStats.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <p className="stat-value">{stat.value}</p>
                  <p className="stat-label">{stat.label}</p>
                  <p className="stat-desc">{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div className="gradient-card">
              <p className="label">实时分析</p>
              <h3>Admin Clone 控制台</h3>
              <ul>
                <li>DOM 节点 132 / 表格 4 / 表单 2</li>
                <li>菜单节点 28 个 · 自动遍历中</li>
                <li>导出项目：CRM-Next v1</li>
              </ul>
              <div className="status-pill">Codegen Ready</div>
            </div>
          </div>
        </section>

        <section id="install" className="section install">
          <div>
            <p className="section-label">本地安装</p>
            <h2>尚未上架 Chrome Web Store？没关系，直接下载 ZIP 即用</h2>
            <p>
              我们会在每次发版后同步更新下载包。按照以下步骤，即可在任何 Chrome 浏览器完成安装：
            </p>
            <ol>
              {installSteps.map((step, index) => (
                <li key={step}>
                  <span className="step-index">{index + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="download-card">
            <p>最新版本 · 2025.11.29</p>
            <h3>Admin Clone v0.1.0</h3>
            <p>包含 dist 目录、配置说明与快速入门指南。</p>
            <a className="primary" href={downloadUrl} download>
              下载 ZIP
            </a>
            <p className="hint">
              小提示：替换为你在插件源码仓库中构建的最新 dist，可持续复用此页面。
            </p>
          </div>
        </section>

        <section id="features" className="section">
          <div className="section-heading">
            <p className="section-label">功能亮点</p>
            <h2>覆盖 README 中的全部核心能力</h2>
            <p>AI DOM 分析、菜单遍历、代码生成、ZIP 导出与会话管理，一个都不少。</p>
          </div>
          <div className="feature-grid">
            {featureHighlights.map((feature) => (
              <article key={feature.title} className="feature-card">
                <span className="tag">{feature.tag}</span>
                <h3>{feature.title}</h3>
                <p>{feature.subtitle}</p>
                <p className="metric">{feature.metric}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="workflow" className="section">
          <div className="section-heading">
            <p className="section-label">标准工作流</p>
            <h2>Analyze -&gt; Traverse -&gt; Export</h2>
            <p>每一步都有明确的输出与时间预期，可单独演示，也可端到端无人值守。</p>
          </div>
          <div className="timeline">
            {workflowSteps.map((step, index) => (
              <div key={step.title} className="timeline-card">
                <span className="timeline-index">{index + 1}</span>
                <div>
                  <div className="timeline-head">
                    <h3>{step.title}</h3>
                    <span>{step.duration}</span>
                  </div>
                  <p>{step.description}</p>
                  <p className="hint">自动化：{step.automation}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section demo">
          <div className="section-heading">
            <p className="section-label">演示</p>
            <h2>无需长视频，三张截图说明全部体验</h2>
            <p>替换下方占位图即可快速展示最新 UI。</p>
          </div>
          <div className="demo-grid">
            {demoShots.map((shot) => (
              <div key={shot.title} className="demo-card">
                <div className="demo-visual" aria-hidden="true" />
                <h3>{shot.title}</h3>
                <p>{shot.caption}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="split">
            <div>
              <p className="section-label">使用场景</p>
              <h2>面向产品、前端、交付团队的不同价值</h2>
              <div className="usecase-list">
                {useCases.map((item) => (
                  <article key={item.title}>
                    <h3>{item.title}</h3>
                    <p className="pain">痛点：{item.pain}</p>
                    <p>收益：{item.gain}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="tech-card">
              <p className="section-label">技术规格</p>
              <h2>Chrome 扩展 + 前端栈 + 输出兼容</h2>
              <div className="tech-columns">
                <div>
                  <h4>扩展内核</h4>
                  <ul>
                    {techStack.extension.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>运行&导出</h4>
                  <ul>
                    {techStack.runtime.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="compat">
                <div>
                  <p>输入（源后台）</p>
                  <strong>{techStack.compatibility.sources.join(' · ')}</strong>
                </div>
                <div>
                  <p>输出（代码栈）</p>
                  <strong>{techStack.compatibility.output.join(' · ')}</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="section">
          <div className="section-heading">
            <p className="section-label">定价</p>
            <h2>按团队规模选择方案，或直接自助下载</h2>
          </div>
          <div className="pricing-grid">
            {pricingPlans.map((plan) => (
              <article
                key={plan.name}
                className={`pricing-card ${plan.highlight ? 'highlight' : ''}`}
              >
                <span className="tag">{plan.badge}</span>
                <h3>{plan.name}</h3>
                <p className="price">{plan.price}</p>
                <ul>
                  {plan.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button
                  className={plan.highlight ? 'primary' : 'secondary'}
                  type="button"
                  onClick={() => {
                    if (plan.name === 'Solo 创作者') {
                      window.location.href = downloadUrl
                    } else {
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                    }
                  }}
                >
                  {plan.cta}
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="section leadform" id="contact">
          <div className="section-heading">
            <p className="section-label">联系 Admin Clone 团队</p>
            <h2>提交需求，获取部署方案 / 上线提醒</h2>
            <p>我们会在 24 小时内回复，或通过右侧渠道直接沟通。</p>
          </div>
          <div className="lead-grid">
            <form className="lead-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>
                  姓名*
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="王小明"
                  />
                </label>
                <label>
                  邮箱*
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@company.com"
                  />
                </label>
              </div>
              <div className="form-row">
                <label>
                  公司
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                    placeholder="某科技有限公司"
                  />
                </label>
                <label>
                  角色
                  <select
                    value={formData.role}
                    onChange={(e) => handleChange('role', e.target.value)}
                  >
                    {['产品经理', '前端负责人', '交付/实施', '其他'].map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="form-row">
                <label>
                  目标后台技术栈
                  <select
                    value={formData.stack}
                    onChange={(e) => handleChange('stack', e.target.value)}
                  >
                    {['Ant Design', 'Element Plus', 'Arco Design', '其他'].map((stack) => (
                      <option key={stack} value={stack}>
                        {stack}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  预计页面数量
                  <select
                    value={formData.pages}
                    onChange={(e) => handleChange('pages', e.target.value)}
                  >
                    {['< 30 页', '30-50 页', '50-100 页', '100+ 页'].map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                使用场景 / 备注
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="例如：需要复制 CRM 后台，包含 60+ 菜单与审批流。"
                />
              </label>
              {error && <p className="error">{error}</p>}
              <button className="primary" type="submit" disabled={formStatus === 'submitting'}>
                {formStatus === 'submitting' ? '提交中...' : '提交需求'}
              </button>
              <p className="privacy">
                提交即代表你同意我们使用该信息联系你，内容仅用于产品沟通。
              </p>
              <p className="success" aria-live="polite">
                {formStatus === 'success' && '已收到！我们会在 24 小时内邮件回复。'}
              </p>
            </form>
            <div className="contact-card">
              <h3>也可以直接加我们</h3>
              <ul>
                {contactChannels.map((channel) => (
                  <li key={channel.label}>
                    <span>{channel.label}</span>
                    <strong>{channel.value}</strong>
                  </li>
                ))}
              </ul>
              <p>欢迎附上业务背景或对导出代码的要求，我们可以提供专属 Demo。</p>
            </div>
          </div>
        </section>

        <section id="resources" className="section resources">
          <div className="section-heading">
            <p className="section-label">资源</p>
            <h2>下载、阅读、验证，全部一步到位</h2>
          </div>
          <div className="resource-grid">
            {resources.map((resource) => (
              <article key={resource.title} className="resource-card">
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
                <a href={resource.href} target={resource.href.startsWith('#') ? '_self' : '_blank'} rel="noreferrer">
                  {resource.action}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="section faq">
          <div className="section-heading">
            <p className="section-label">FAQ</p>
            <h2>最常见的问题一次解答</h2>
          </div>
          <div className="faq-list">
            {faqItems.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section final-cta">
          <div>
            <p className="section-label">准备好了吗</p>
            <h2>现在就复制你的下一个管理后台</h2>
          </div>
          <div className="hero-actions">
            <a className="primary" href={downloadUrl} download>
              下载最新 ZIP
            </a>
            <a className="secondary" href="#contact">
              预约演示 / 企业需求
            </a>
          </div>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Admin Clone · Chrome Extension</p>
        <p>Made with React + Vite · 部署到任意 Nginx 静态目录即可上线</p>
      </footer>
    </div>
  )
}

export default App
