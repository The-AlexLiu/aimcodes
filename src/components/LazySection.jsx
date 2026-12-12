import { Component, Suspense, useState } from 'react'
import { createTranslator } from '../i18n/translations.js'

// WebKit can reuse a failed module preload even after a page reload.
// Only retry failed local bundles, and only when the player asks to reload.
const failedBundles = new Set()
if (typeof document !== 'undefined') {
  document.addEventListener('error', ({ target }) => {
    if (target instanceof HTMLLinkElement && ['modulepreload', 'stylesheet'].includes(target.rel)
      && target.href.startsWith(`${location.origin}/assets/`)) failedBundles.add(target.href)
  }, true)
}

async function reloadPage() {
  if (failedBundles.size) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 3000)
    await Promise.allSettled(Array.from(failedBundles, (url) =>
      fetch(url, { cache: 'reload', signal: controller.signal }).then(response => response.arrayBuffer())))
    clearTimeout(timer)
  }
  window.location.reload()
}

export function SectionUnavailable() {
  const [reloading, setReloading] = useState(false)
  const t = createTranslator(document.documentElement.lang)
  return (
    <div className="section-unavailable" role="alert">
      <p>{t('loading.failed')}</p>
      <button className="secondary-button" type="button" disabled={reloading} onClick={() => {
        setReloading(true)
        void reloadPage()
      }}>{reloading ? t('loading.route') : t('loading.reload')}</button>
    </div>
  )
}

// Cached HTML can reference a retired bundle after a deploy. Keep the rest of
// the page usable and let the player decide when it is safe to reload.
export default class LazySection extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    const { error } = this.state
    if (error) {
      if (!/dynamically imported module|module script|importing a module|CSS preload|preload CSS|loading chunk/i.test(error.message)) throw error
      return <SectionUnavailable />
    }
    return <Suspense fallback={this.props.fallback}>{this.props.children}</Suspense>
  }
}
