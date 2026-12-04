import { breadcrumbCopy } from '../seo/breadcrumbs.js'
import { agentsCopy } from '../seo/agentsContent.js'
import { useEffect, useRef, useState } from 'react'
import { BrandMark, BrandWordmark } from './BrandLogo.jsx'
import Icon from './Icon.jsx'
import EntryLanguageMenu from './EntryLanguageMenu.jsx'
import { routePath } from '../seo/routes.js'
import { seoCopy } from '../seo/content.js'
import { playbookLabel } from '../seo/playbookLabels.js'

export default function SiteHeader({
  locale,
  route,
  languages,
  currentLanguage,
  onLanguageChange,
  onFinderOpen,
  entryLanguageOpen,
  t,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef(null)
  const desktopMenuButtonRef = useRef(null)
  const mobileMenuButtonRef = useRef(null)
  const lastMenuTriggerRef = useRef(null)
  const drawerRef = useRef(null)
  const showFinder = route.type === 'finder'
  const exploreActive = route.type === 'catalog' || route.type === 'crosshair' || route.type === 'collection' || route.type === 'players'
  const resourcesActive = route.type === 'agents' || route.type === 'guide' || route.type === 'article' || route.type === 'tool'
  const content = seoCopy(locale)

  useEffect(() => {
    if (!menuOpen) return undefined

    const closeOnOutsideClick = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false)
    }
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        lastMenuTriggerRef.current?.focus({ preventScroll: true })
      }
    }

    document.addEventListener('focusin', closeOnOutsideClick)
    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('focusin', closeOnOutsideClick)
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined
    const frame = window.requestAnimationFrame(() => {
      const links = Array.from(drawerRef.current.querySelectorAll('a[href]'))
      links.find((link) => link.getClientRects().length)?.focus()
    })
    return () => window.cancelAnimationFrame(frame)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="topbar" ref={headerRef}>
      <div className="topbar-inner">
        <a className="brand" href={routePath(locale, { type: 'home' })} aria-label={`AimCodes · ${breadcrumbCopy(locale).home}`}>
          <BrandMark />
          <BrandWordmark />
        </a>

        <nav className="primary-nav" aria-label={t('nav.primary')}>
          <a className={exploreActive ? 'is-active' : ''} aria-current={route.type === 'catalog' ? 'page' : undefined} href={routePath(locale, { type: 'catalog' })}>{t('nav.explore')}</a>
          <a className={`nav-finder ${showFinder ? 'is-active' : ''}`} aria-current={showFinder ? 'page' : undefined} href={routePath(locale, { type: 'finder' })} onClick={onFinderOpen}>{t('nav.finder')}</a>
          <button
            className={resourcesActive || menuOpen ? 'is-active' : ''}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-navigation-panel"
            ref={desktopMenuButtonRef}
            onClick={() => {
              lastMenuTriggerRef.current = desktopMenuButtonRef.current
              setMenuOpen((current) => !current)
            }}
          >
            {t('nav.more')} <Icon name="chevronDown" size={15} />
          </button>
        </nav>

        {entryLanguageOpen ? <EntryLanguageMenu locale={locale} route={route} t={t} onLanguageChange={onLanguageChange} open /> : <label className="language-selector" title={t('language.label')}>
          <Icon name="globe" size={17} />
          <span className="language-value"><b>{currentLanguage.short}</b><em>{currentLanguage.label}</em></span>
          <Icon name="chevronDown" size={14} />
          <select value={locale} onChange={(event) => onLanguageChange(event.target.value)} aria-label={t('language.label')}>
            {languages.map((item) => <option value={item.code} key={item.code}>{item.label}</option>)}
          </select>
        </label>}

        <button
          ref={mobileMenuButtonRef}
          className="mobile-menu"
          type="button"
          aria-label={menuOpen ? t('nav.close') : t('nav.more')}
          aria-expanded={menuOpen}
          aria-controls="site-navigation-panel"
          onClick={() => {
            lastMenuTriggerRef.current = mobileMenuButtonRef.current
            setMenuOpen((current) => !current)
          }}
        >
          <Icon name={menuOpen ? 'x' : 'menu'} />
        </button>

        <div ref={drawerRef} className={`nav-drawer ${menuOpen ? 'is-open' : ''}`} id="site-navigation-panel">
          <nav className="nav-drawer-primary" aria-label={t('nav.primary')}>
            <a className={exploreActive ? 'is-active' : ''} aria-current={route.type === 'catalog' ? 'page' : undefined} href={routePath(locale, { type: 'catalog' })} onClick={closeMenu}>{t('nav.explore')}</a>
            <a className={showFinder ? 'is-active' : ''} aria-current={showFinder ? 'page' : undefined} href={routePath(locale, { type: 'finder' })} onClick={() => { closeMenu(); onFinderOpen() }}>{t('nav.finder')}</a>
          </nav>
          <nav className="nav-drawer-group" aria-label={t('nav.collections')}>
            <span>{t('nav.collections')}</span>
            <a href={routePath(locale, { type: 'collection', collectionKey: 'best' })} onClick={closeMenu}>{content.collections.best.label}</a>
            <a href={routePath(locale, { type: 'collection', collectionKey: 'dot' })} onClick={closeMenu}>{content.collections.dot.label}</a>
            <a href={routePath(locale, { type: 'collection', collectionKey: 'cute' })} onClick={closeMenu}>{content.collections.cute.label}</a>
            <a href={routePath(locale, { type: 'collection', collectionKey: 'small' })} onClick={closeMenu}>{content.collections.small.label}</a>
          </nav>
          <nav className="nav-drawer-group" aria-label={t('nav.learn')}>
            <span>{t('nav.learn')}</span>
            <a href={routePath(locale, { type: 'agents' })} onClick={closeMenu}>{agentsCopy(locale).nav}</a>
            <a href={routePath(locale, { type: 'tool', toolKey: 'playbook' })} onClick={closeMenu}>{playbookLabel(locale)}</a>
            <a href={routePath(locale, { type: 'guide' })} onClick={closeMenu}>{content.footer.guide}</a>
            <a href={routePath(locale, { type: 'article', articleKey: 'settings' })} onClick={closeMenu}>{content.footer.settings}</a>
            <a href={routePath(locale, { type: 'article', articleKey: 'colors' })} onClick={closeMenu}>{content.footer.colors}</a>
            <a href={routePath(locale, { type: 'tool', toolKey: 'generator' })} onClick={closeMenu}>{t('nav.generator')}</a>
          </nav>
        </div>
      </div>
    </header>
  )
}
