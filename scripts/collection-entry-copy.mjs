// Inlined only on pages with comparison cards. Keep this function self-contained.
// The link and native code disclosure work even when scripts or Clipboard are unavailable.
export function enableEntryCopy() {
  if (!navigator.clipboard?.writeText) return
  const entry = document.querySelector('[data-collection-entry], [data-article-entry]')
  entry.copies = []
  for (const button of entry.querySelectorAll('button[data-entry-copy]')) {
    const details = button.nextElementSibling
    const code = details.querySelector('code')
    const label = button.querySelector('span')
    const original = label.textContent
    const name = button.getAttribute('aria-label')
    let timer
    button.onclick = () => {
      const result = (async () => {
        try {
          await navigator.clipboard.writeText(code.textContent)
          return true
        } catch {
          return false
        }
      })()
      entry.copies.push({ id: button.dataset.entryCopy, result, time: Date.now() })
      result.then(success => {
        if (!button.isConnected) return
        clearTimeout(timer)
        label.textContent = success ? button.dataset.copied : original
        button.setAttribute('aria-label', success ? button.dataset.done : name)
        button.classList.toggle('is-copied', success)
        if (!success) {
          details.open = true
          details.querySelector('summary').focus()
          window.getSelection()?.selectAllChildren(code)
          return
        }
        timer = setTimeout(() => {
          label.textContent = original
          button.setAttribute('aria-label', name)
          button.classList.remove('is-copied')
        }, 1800)
      })
    }
    button.previousElementSibling.hidden = true
    button.hidden = false
  }
}
