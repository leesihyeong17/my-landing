import { useEffect, useState } from 'react'
import { content } from './content'
import Waitlist from './components/Waitlist'
import './App.css'

function Icon({ name }) {
  if (name === 'guide') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 3.5h9.5A2.5 2.5 0 0 1 18 6v14H8.5A2.5 2.5 0 0 1 6 17.5v-14Z" />
        <path d="M6 17.5A2.5 2.5 0 0 1 8.5 15H18M9.5 7.5H14M9.5 11H14" />
      </svg>
    )
  }
  if (name === 'record') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h5M8 16h8" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 3v-3H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
      <path d="M7 9h10M7 13h6" />
    </svg>
  )
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('naranhi-theme')
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme
      }
    } catch {
      // localStorage를 사용할 수 없는 경우 시스템 설정을 사용합니다.
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.title = content.title
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('naranhi-theme', theme)
    } catch {
      // 저장 실패 시 현재 세션의 테마 전환은 계속 동작합니다.
    }
  }, [theme])

  useEffect(() => {
    let frameId

    const updateScrollBackground = () => {
      frameId = undefined
      const scrollableHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      )
      const progress = Math.min(Math.max(window.scrollY / scrollableHeight, 0), 1)
      document.documentElement.style.setProperty('--scroll-progress', progress)
      document.documentElement.style.setProperty(
        '--scroll-shift-x',
        `${Math.round(progress * 90)}px`,
      )
      document.documentElement.style.setProperty(
        '--scroll-shift-y',
        `${Math.round(progress * -180)}px`,
      )
    }

    const handleScroll = () => {
      if (frameId === undefined) {
        frameId = window.requestAnimationFrame(updateScrollBackground)
      }
    }

    updateScrollBackground()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (frameId !== undefined) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [])

  return (
    <>
      <div className="scroll-background" aria-hidden="true" />
      <a className="skip-link" href="#main">
        {content.skipToContent}
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label={content.brand}>
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
            </span>
            {content.brand}
          </a>
          <nav className="site-nav" aria-label={content.brand}>
            {content.nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <button
              className="theme-toggle"
              type="button"
              onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? content.theme.lightLabel : content.theme.darkLabel}
              title={theme === 'dark' ? content.theme.lightLabel : content.theme.darkLabel}
            >
              <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
            </button>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero-section" id="top">
          <div className="hero-inner">
            <div className="hero-copy">
              <h1>{content.hero.title}</h1>
              <p>{content.hero.description}</p>
              <a className="primary-button" href={`#${content.waitlist.id}`}>
                {content.hero.cta}
              </a>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="phone-card phone-card-back">
                <span />
                <span />
              </div>
              <div className="phone-card phone-card-front">
                <div className="phone-avatar">나</div>
                <div className="phone-line phone-line-wide" />
                <div className="phone-line" />
                <div className="phone-chat">
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section challenges" id={content.challenges.id}>
          <div className="section-inner">
            <h2>{content.challenges.title}</h2>
            <div className="challenge-grid">
              {content.challenges.items.map((item, index) => (
                <article className="challenge-card" key={item.title}>
                  <div className="challenge-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section solutions" id={content.solutions.id}>
          <div className="section-inner">
            <div className="section-heading">
              <h2>{content.solutions.title}</h2>
              <p>{content.solutions.description}</p>
            </div>
            <div className="solution-grid">
              {content.solutions.cards.map((card) => (
                <article className="solution-card" key={card.title}>
                  <div className="icon-box">
                    <Icon name={card.icon} />
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section flow" id={content.flow.id}>
          <div className="section-inner">
            <h2>{content.flow.title}</h2>
            <div className="flow-list">
              {content.flow.steps.map((step, index) => (
                <article className="flow-step" key={step.title}>
                  <div className="step-number" aria-hidden="true">
                    {index + 1}
                  </div>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq" id={content.faq.id}>
          <div className="section-inner">
            <h2>{content.faq.title}</h2>
            <div className="faq-list">
              {content.faq.items.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Waitlist />
      </main>

      <footer>
        <div className="footer-inner">
          <span>{content.footer.copyright}</span>
        </div>
      </footer>
    </>
  )
}

export default App
