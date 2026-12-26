import { BrandMark, BrandWordmark } from '../src/components/BrandLogo.jsx'
import SeoPageIntro from '../src/components/SeoPageIntro.jsx'
import CrosshairSeoDetails from '../src/components/CrosshairSeoDetails.jsx'
import { detailHeading } from '../src/seo/content.js'
import MapContrast, { ProfileContrast } from '../src/components/MapContrast.jsx'
import FootprintComparison from '../src/components/FootprintComparison.jsx'
import EntryLanguageMenu from '../src/components/EntryLanguageMenu.jsx'
import Icon from '../src/components/Icon.jsx'
import SeoArticlePage from '../src/components/SeoArticlePage.jsx'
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
          <a className={route.type === 'collection' ? 'is-active' : undefined} href={catalog}>{t('nav.explore')}</a>
          <a className="nav-finder" href={routePath(locale, { type: 'finder' })}>{t('nav.finder')}</a>
          <a href={routePath(locale, { type: 'guide' })}>{t('nav.learn')}</a>
        </nav>
        <EntryLanguageMenu locale={locale} route={route} t={t} />
        <a className="mobile-menu" href={catalog} aria-label={t('nav.explore')}><Icon name="search" /></a>
      </div>
    </header>
  )
}

function StaticPreview({ crosshair, scale }) {
  const parsed = parseCrosshairCode(crosshair.code, { fallbackColor: crosshair.color })
  return (
    <svg className="crosshair-canvas" aria-hidden="true">
      <svg x="50%" y="50%" width="1" height="1" overflow="visible">
        {crosshairRects(parsed, scale).map(({ opacity, ...rect }, index) => <rect {...rect} fillOpacity={opacity} key={index} />)}
      </svg>
    </svg>
  )
}

function CollectionCard({ crosshair, href, displayName, shapeLabel, showCode, t }) {
  const name = displayName || crosshair.name
  return (
    <article className={`crosshair-card is-comparison${crosshair.isCute ? ' is-cute' : ''}${showCode ? ' has-code' : ''}`}>
      <a className="card-select" href={href} aria-label={t('card.test', { name: `${name}, ${shapeLabel}, 1× / 4×` })}>
        <span className="card-preview">
          {[1, 4].map((scale) => <span className="comparison-scale" key={scale}>
            <span className="comparison-sample">
              <StaticPreview crosshair={crosshair} scale={scale} />
            </span>
            <span>{scale}×</span>
          </span>)}
        </span>
        <span className="card-info"><span className="card-title">{displayName || crosshair.shortName}</span><span className="comparison-shape">{shapeLabel}</span></span>
      </a>
      {showCode && (
        <>
          <a className="icon-button card-copy" href={href}>{t('modal.test')}</a>
          <button hidden type="button" className="icon-button card-copy" data-entry-copy={crosshair.id}
            aria-label={t('card.copy', { name })} data-done={t('card.copied', { name })} data-copied={t('actions.copiedShort')}>
            <Icon name="copy" size={18} />
            <span aria-live="polite">{t('actions.copyShort')}</span>
          </button>
        </>
      )}
      <details className="card-code" data-entry-code={crosshair.id}>
        <summary>{t('modal.code')}</summary>
        <code>{crosshair.code}</code>
      </details>
    </article>
  )
}

// Use a real, selectable profile and SVG on slow connections, before the
// interactive map, copy controls and customization tools are available.
function PreviewEntry({ locale, route, current, items, referenceHtml, staticMap }) {
  const t = createTranslator(locale)
  const home = route.type === 'home'
  const ContrastPanel = home ? MapContrast : ProfileContrast
  return (
    <div className="app-shell" data-locale={locale} data-preview-entry="">
      <a className="skip-to-content" href="#top">{t('nav.skip')}</a>
      <CollectionHeader locale={locale} route={route} t={t} />
      <main id="top" tabIndex={-1}>
        {home ? <SeoPageIntro type="home" locale={locale} /> : (
          <div className="crosshair-return-row"><a href={routePath(locale, { type: 'catalog' })}>
            <Icon name="arrowLeft" size={17} /> {t('nav.explore')}
          </a></div>
        )}
        <section className={`workspace ${home ? 'is-home-preview' : 'is-crosshair-detail'}`} id="preview" aria-label={t('workspace.label')}>
          <div className="preview-frame">
            <img src={staticMap} width="914" height="514" alt={t('preview.mapAlt', { map: t('maps.ascent') })} decoding="async" />
            <StaticPreview crosshair={current} scale={2.25} />
            <div className="hud-map"><strong>{t('maps.ascent').toLocaleUpperCase(locale)}</strong></div>
          </div>
          <aside className="detail-panel">
            <div className="detail-heading">
              {home ? <h2>{current.name}</h2> : <h1>{detailHeading(locale, current)}</h1>}
              <p>{current.description}</p>
            </div>
            <div className="seo-code-panel"><div>
              <span>{t('modal.code')}</span><code>{current.code}</code>
            </div></div>
            <a className="secondary-button" href={routePath(locale, { type: 'guide' })}>{t('actions.import')}</a>
          </aside>
        </section>
        <ContrastPanel locale={locale} t={t} crosshair={current} staticMap={staticMap} />
        {home ? <FootprintComparison locale={locale} context="home" items={items} snapshot /> :
          <CrosshairSeoDetails locale={locale} crosshair={current} items={items} snapshot />}
        <div className="collection-reference" dangerouslySetInnerHTML={{ __html: referenceHtml }} />
      </main>
    </div>
  )
}

export default function PageEntry({ locale, route, items, referenceHtml, staticMap, current }) {
  if (current) return <PreviewEntry {...{ locale, route, current, items, referenceHtml, staticMap }} />
  const article = route.type === 'article'
  const t = createTranslator(locale)
  return (
    <div className="app-shell" data-locale={locale} data-collection-entry={article ? undefined : ''} data-article-entry={article ? '' : undefined}>
      <a className="skip-to-content" href="#top">{t('nav.skip')}</a>
      <CollectionHeader locale={locale} route={route} t={t} />
      <main id="top" tabIndex={-1} className={article ? 'guide-main' : undefined}>
        {article ? (
          <SeoArticlePage locale={locale} articleKey={route.articleKey} crosshairs={items}
            t={t} Card={CollectionCard} StaticPreview={StaticPreview} staticMap={staticMap} />
        ) : (
          <>
            <SeoCollectionIntro locale={locale} collectionKey={route.collectionKey} crosshairs={items}
              count={items.length} t={t} staticMap={staticMap} Card={CollectionCard} />
            <div className="collection-reference" dangerouslySetInnerHTML={{ __html: referenceHtml }} />
          </>
        )}
      </main>
    </div>
  )
}
