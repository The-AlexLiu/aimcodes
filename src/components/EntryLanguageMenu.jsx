import { languages } from '../i18n/translations.js'
import { routePath } from '../seo/routes.js'
import Icon from './Icon.jsx'

export default function EntryLanguageMenu({ locale, route, t, open = false, onLanguageChange }) {
  const language = languages.find(({ code }) => code === locale)
  return (
    <details className="entry-language" open={open || undefined}>
      <summary className="language-selector" aria-label={t('language.label')}>
        <Icon name="globe" size={17} />
        <span className="language-value"><b>{language.short}</b><em>{language.label}</em></span>
        <Icon name="chevronDown" size={14} />
      </summary>
      <div>{languages.map(({ code, label }) => (
        <a key={code} href={routePath(code, route)} lang={code} hrefLang={code} onClick={(event) => {
          if (!onLanguageChange || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          event.preventDefault()
          onLanguageChange(code)
        }}>{label}</a>
      ))}</div>
    </details>
  )
}
