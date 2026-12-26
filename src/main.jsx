import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import App from './App.jsx'
import { SectionUnavailable } from './components/LazySection.jsx'
import './styles.css'
import { initializeAnalytics } from './utils/analytics.js'
import { initializeClarity } from './utils/clarity.js'
import { redirectLegacyLanguageUrl } from './i18n/localeRoutes.js'
import { redirectLegacyAppUrl } from './seo/routes.js'

// Replacing a pressed control between pointerdown and click (or Space down/up)
// cancels its native action. Let the original element finish, including cancellation.
function afterEntryPress(entry, upgrade) {
  if (!entry.querySelector('a:active, button:active, summary:active')) {
    upgrade()
    return
  }

  const events = ['pointerup', 'pointercancel', 'keyup', 'blur']
  const resume = () => {
    clearTimeout(fallback)
    for (const event of events) window.removeEventListener(event, resume)
    // Native clicks and disclosure toggles run after the release event.
    setTimeout(upgrade, 0)
  }
  for (const event of events) window.addEventListener(event, resume)
  const fallback = setTimeout(resume, 4000)
}

function upgradeEntry(root, entry, mount) {
  const active = document.activeElement
  const entryState = {
    copies: entry.copies || [],
    focusedQuestion: active.matches('.collection-reference details:not([data-entry-code]) > summary') ? active.textContent.trim() : null,
    codes: new Set(Array.from(root.querySelectorAll('details[data-entry-code][open]'), (item) => item.dataset.entryCode)),
    summaries: new Set(Array.from(root.querySelectorAll('.collection-reference details[open] > summary, .seo-article-faq details[open] > summary'), (item) => item.textContent.trim())),
    profileContrastOpen: !!root.querySelector('.profile-contrast[open]'),
    contrastOpen: !!root.querySelector('.contrast-method[open]'),
    changesOpen: !!root.querySelector('.footprint-changes[open]'),
    methodOpen: !!root.querySelector('.footprint-method[open]'),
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
  const copyId = active.dataset.entryCopy
  // A shortcut can land on the static theme index or trial during download.
  // Keep its destination in view when the interactive cards replace it.
  const jump = active.closest('#collection[tabindex]:target, #trial:target')
  // The browser may still be scrolling towards a target below the viewport.
  const followJump = jump && jump.getBoundingClientRect().top >= 0
  const selection = window.getSelection()
  const selectedCode = codeId && !selection?.isCollapsed && active.nextElementSibling?.contains(selection?.anchorNode)
  flushSync(() => mount(entryState))
  const links = Array.from(root.querySelectorAll('a[href]')).filter((item) => item.href === href)
  const matchingLink = links.find((item) => item.textContent.trim() === label) || links[0]
  const codeSummary = codeId && root.querySelector(`details[data-entry-code="${CSS.escape(codeId)}"] > summary`)
  const languageControl = language && root.querySelector('.entry-language > summary, .language-selector select')
  const matchingSummary = Array.from(root.querySelectorAll('summary')).find((item) => item.textContent.trim() === label)
  const copyButton = copyId && root.querySelector(`button[data-entry-copy="${CSS.escape(copyId)}"]`)
  const match = link ? matchingLink : copyButton || codeSummary || languageControl || matchingSummary || matchingLink
  const destination = jump && root.querySelector('#' + jump.id)
  const nextFocus = (jump === active && destination) || match || root.querySelector('#top')
  nextFocus?.focus({ preventScroll: true })
  if (followJump && destination) {
    destination.scrollIntoView({ behavior: 'instant' })
    // A pending frame of the old smooth scroll can still move the new page.
    window.requestAnimationFrame(() => {
      if (document.activeElement === nextFocus && destination.isConnected) {
        destination.scrollIntoView({ behavior: 'instant' })
      }
    })
  }
  if (selectedCode && codeSummary) window.getSelection()?.selectAllChildren(codeSummary.nextElementSibling)
}

if (!redirectLegacyLanguageUrl() && !redirectLegacyAppUrl()) {
  initializeAnalytics()
  initializeClarity()

  const root = document.getElementById('root')
  const mount = (props) => createRoot(root).render(
    <StrictMode>
      <App {...props} />
    </StrictMode>,
  )

  const preview = root.querySelector('[data-preview-entry]')
  const entry = root.querySelector('[data-collection-entry], [data-article-entry]')
  if (preview) {
    afterEntryPress(preview, () => upgradeEntry(root, preview, entryState => mount({ entryState })))
  } else if (entry) {
    // Retain the readable first view until the matching interactive component is ready.
    const article = entry.hasAttribute('data-article-entry')
    const component = article ? import('./components/SeoArticlePage.jsx') : import('./components/SeoCollectionIntro.jsx')
    component.then(
      ({ default: Page }) => afterEntryPress(entry, () => {
        upgradeEntry(root, entry, (entryState) =>
          mount(article ? { ArticlePage: Page, entryState } : { CollectionIntro: Page, entryState }))
      }),
      () => {
        const notice = document.createElement('div')
        entry.querySelector('main').prepend(notice)
        createRoot(notice).render(<SectionUnavailable />)
      },
    )
  } else {
    // Keep the generated content while React resolves the route chunk. The
    // interactive footer already provides the static site information links.
    const shell = root.querySelector('main.seo-static-shell')
    if (shell) {
      afterEntryPress(root, () => {
        const staticNodes = Array.from(shell.children).filter(node => !node.matches('.site-info-links.is-compact'))
        mount({ staticNodes })
      })
    } else {
      mount()
    }
  }
}
