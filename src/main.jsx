import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import App from './App.jsx'
import './styles.css'
import { initializeAnalytics } from './utils/analytics.js'
import { initializeClarity } from './utils/clarity.js'
import { redirectLegacyLanguageUrl } from './i18n/localeRoutes.js'
import { redirectLegacyAppUrl } from './seo/routes.js'

function upgradeCollection(root, mount) {
  const active = document.activeElement
  const entryState = {
    focusedQuestion: active.matches('.collection-reference details:not([data-entry-code]) > summary') ? active.textContent.trim() : null,
    codes: new Set(Array.from(root.querySelectorAll('details[data-entry-code][open]'), (item) => item.dataset.entryCode)),
    summaries: new Set(Array.from(root.querySelectorAll('.collection-reference details[open] > summary'), (item) => item.textContent.trim())),
    topicsOpen: !!root.querySelector('.seo-topic-links details[open]'),
    languageOpen: !!root.querySelector('.entry-language[open]'),
  }
  if (!root.contains(active)) {
    mount(entryState)
    return
  }

  const link = active.closest('a[href]')
  const cardLink = active.closest('article, li')?.querySelector('a[href]')
  const href = link?.href || cardLink?.href
  const label = active.textContent.trim()
  const language = !!active.closest('.entry-language')
  const codeId = active.closest('[data-entry-code]')?.dataset.entryCode
  flushSync(() => mount(entryState))
  const links = Array.from(root.querySelectorAll('a[href]')).filter((item) => item.href === href)
  const matchingLink = links.find((item) => item.textContent.trim() === label) || links[0]
  const codeSummary = codeId && root.querySelector(`details[data-entry-code="${CSS.escape(codeId)}"] > summary`)
  const languageControl = language && root.querySelector('.entry-language > summary, .language-selector select')
  const matchingSummary = Array.from(root.querySelectorAll('summary')).find((item) => item.textContent.trim() === label)
  const match = link ? matchingLink : codeSummary || languageControl || matchingSummary || matchingLink
  const nextFocus = match || root.querySelector('#top')
  nextFocus?.focus({ preventScroll: true })
}

if (!redirectLegacyLanguageUrl() && !redirectLegacyAppUrl()) {
  initializeAnalytics()
  initializeClarity()

  const root = document.getElementById('root')
  const mount = (CollectionIntro, entryState) => createRoot(root).render(
    <StrictMode>
      <App CollectionIntro={CollectionIntro} entryState={entryState} />
    </StrictMode>,
  )

  if (root.querySelector('[data-collection-entry]')) {
    // Keep the usable HTML in place while the collection's interactive chunk loads.
    import('./components/SeoCollectionIntro.jsx').then(({ default: Intro }) => upgradeCollection(root, (state) => mount(Intro, state)))
  } else {
    mount()
  }
}
