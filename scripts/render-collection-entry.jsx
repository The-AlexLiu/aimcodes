import { BrandMark, BrandWordmark } from '../src/components/BrandLogo.jsx'
import EntryLanguageMenu from '../src/components/EntryLanguageMenu.jsx'
import Icon from '../src/components/Icon.jsx'
import SeoCollectionIntro from '../src/components/SeoCollectionIntro.jsx'
import { createTranslator } from '../src/i18n/translations.js'
import { breadcrumbCopy } from '../src/seo/breadcrumbs.js'
import { routePath } from '../src/seo/routes.js'
import { parseCrosshairCode } from '../src/utils/crosshairCode.js'
import { crosshairRects } from '../src/utils/crosshairRects.js'

function CollectionHeader({ locale, route, t }) {
  const catalog = routePath(locale, { type: 'catalog' })
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href={routePath(locale, { type: 'home' })} aria-label={`AimCodes · ${breadcrumbCopy(locale).home}`}>
          <BrandMark /><BrandWordmark />
        </a>
        <nav className="primary-nav" aria-label={t('nav.primary')}>
          <a className="is-active" href={catalog}>{t('nav.explore')}</a>
          <a className="nav-finder" href={routePath(locale, { type: 'finder' })}>{t('nav.finder')}</a>
          <a href={routePath(locale, { type: 'guide' })}>{t('nav.learn')}</a>
        </nav>
        <EntryLanguageMenu locale={locale} route={route} t={t} />
        <a className="mobile-menu" href={catalog} aria-label={t('nav.explore')}><Icon name="search" /></a>
      </div>
    </header>
  )
}

function CollectionCard({ crosshair, href, displayName, shapeLabel, showCode, t }) {
  const parsed = parseCrosshairCode(crosshair.code, { fallbackColor: crosshair.color })
  return (
    <article className={`crosshair-card is-comparison${showCode ? ' has-code' : ''}`}>
      <a className="card-select" href={href}>
        <span className="card-preview">
          {[1, 4].map((scale) => <span className="comparison-scale" key={scale}>
            <span className="comparison-sample">
              <svg className="crosshair-canvas" aria-hidden="true">
                <svg x="50%" y="50%" width="1" height="1" overflow="visible">
                  {crosshairRects(parsed, scale).map(({ opacity, ...rect }, index) => <rect {...rect} fillOpacity={opacity} key={index} />)}
                </svg>
              </svg>
            </span>
            <span>{scale}×</span>
          </span>)}
        </span>
        <span className="card-info"><span className="card-title">{displayName || crosshair.shortName}</span><span className="comparison-shape">{shapeLabel}</span></span>
      </a>
      {showCode && <a className="icon-button card-copy" href={href}>{t('modal.test')}</a>}
      <details className="card-code" data-entry-code={crosshair.id}>
        <summary>{t('modal.code')}</summary>
        <code>{crosshair.code}</code>
      </details>
    </article>
  )
}

export default function CollectionEntry({ locale, route, items, referenceHtml }) {
  const t = createTranslator(locale)
  return (
    <div className="app-shell" data-locale={locale} data-collection-entry="">
      <a className="skip-to-content" href="#top">{t('nav.skip')}</a>
      <CollectionHeader locale={locale} route={route} t={t} />
      <main id="top" tabIndex={-1}>
        <SeoCollectionIntro locale={locale} collectionKey={route.collectionKey} crosshairs={items}
          count={items.length} t={t} Card={CollectionCard} />
        <div className="collection-reference" dangerouslySetInnerHTML={{ __html: referenceHtml }} />
      </main>
    </div>
  )
}
