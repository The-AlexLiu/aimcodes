import { useEffect } from 'react'
import { trustCopy } from '../seo/trustContent.js'
import { routePath } from '../seo/routes.js'

function savedExclusion() {
  // Read the value saved by GA4 and Clarity at startup. A URL parameter
  // alone doesn't mean that the browser accepted the change.
  try {
    const excluded = window.localStorage.getItem('aimcodes-analytics-excluded-v1') === '1'
    const params = new URLSearchParams(window.location.search)
    if (params.get('analytics_optout') === '1' && !excluded) return null
    if (params.get('analytics_optin') === '1' && excluded) return null
    return excluded
  } catch {
    return null
  }
}

function AnalyticsPreference({ choice }) {
  const excluded = savedExclusion()

  useEffect(() => {
    const url = new URL(window.location.href)
    if (!url.searchParams.has('analytics_optout') && !url.searchParams.has('analytics_optin')) return
    if (excluded === null) return
    // A bookmarked privacy page should never switch analytics back on.
    url.searchParams.delete('analytics_optout')
    url.searchParams.delete('analytics_optin')
    window.history.replaceState(window.history.state, '', url)
    document.getElementById('analytics-choice')?.focus()
  }, [excluded])

  const qa = window.__aimcodesQaMode
  let status = excluded ? choice.off : choice.default
  if (excluded === null) status = choice.unavailable
  if (qa) status = choice.qa
  return (
    <div className="trust-preference" id="analytics-choice" tabIndex={-1}>
      <span role="status">{status}</span>
      {!qa && excluded !== null && (
        <button type="button" onClick={() => window.location.replace(excluded ? choice.restoreUrl : choice.disableUrl)}>
          {excluded ? choice.restore : choice.disable}
        </button>
      )}
    </div>
  )
}

export default function TrustPage({ locale, pageKey, snapshot = false }) {
  const content = trustCopy(locale, pageKey)

  return (
    <article className="trust-page">
      <header className="trust-hero">
        <h1>{content.title}</h1>
        <p>{content.intro}</p>
        <time dateTime={content.updatedAt}>{content.updated}: {content.updatedAt}</time>
      </header>

      <div className="trust-sections">
        {content.sections.map((section, index) => (
          <section key={section.title} className="trust-section">
            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.analytics && (snapshot
                ? <p>{section.analytics.requiresScript}</p>
                : <AnalyticsPreference choice={section.analytics} />)}
              {section.bullets?.length > 0 && (
                <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
              )}
              {section.links?.length > 0 && (
                <div className="trust-links">
                  {section.links.map((link) => (
                    <a key={link.url} href={link.url} target={link.url.startsWith('https:') ? '_blank' : undefined} rel="noopener noreferrer">{link.label}</a>
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}
      </div>

      <nav className="trust-related" aria-label={content.related}>
        <span>{content.related}</span>
        <div>
          <a href={routePath(locale, { type: 'home' })}>AimCodes</a>
          <a href={routePath(locale, { type: 'catalog' })}>{content.back}</a>
        </div>
      </nav>
    </article>
  )
}
