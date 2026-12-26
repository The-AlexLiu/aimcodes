import { createTranslator } from '../src/i18n/translations.js'
import { routePath } from '../src/seo/routes.js'
import { parseCrosshairCode } from '../src/utils/crosshairCode.js'
import { crosshairRects } from '../src/utils/crosshairRects.js'

// Match the first row of CrosshairCollectionSection without fetching thumbnails
// or waiting for Canvas. The code summary occupies the live card's copy slot.
export default function StaticCollectionGallery({ locale, items, count }) {
  const t = createTranslator(locale)
  return (
    <section className="collection-section" id="collection" aria-labelledby="crosshair-collection-title" data-gallery-preview="">
      <div className="catalog-summary">
        <h2 id="crosshair-collection-title">{t('collection.title')}</h2>
        <span>{t(count === 1 ? 'collection.countOne' : 'collection.countMany', { count })}</span>
      </div>
      <div className="crosshair-grid">
        {items.map(item => {
          const parsed = parseCrosshairCode(item.code, { fallbackColor: item.color })
          const rects = crosshairRects(parsed, item.previewScale || 1.8)
          return (
            <article className={`crosshair-card has-code${item.isCute ? ' is-cute' : ''}`} key={item.id}>
              <a className="card-select" href={routePath(locale, { type: 'crosshair', crosshairId: item.id })}
                aria-label={t('card.test', { name: item.name })}>
                <span className="card-preview">
                  <svg className="crosshair-canvas" aria-hidden="true">
                    <svg x="50%" y="50%" width="1" height="1" overflow="visible">
                      {rects.map(({ opacity, ...rect }, i) => <rect {...rect} fillOpacity={opacity} key={i} />)}
                    </svg>
                  </svg>
                </span>
                <span className="card-info"><span className="card-title">{item.shortName}</span></span>
                {!item.isPro && item.isCute && <span className={`pro-label cute-label ${item.category === 'fun' ? 'is-fun' : ''}`}>{t(`badges.${item.category === 'fun' ? 'fun' : 'cute'}`)}</span>}
              </a>
              <details data-entry-code={item.id}>
                <summary className="card-copy" aria-label={`${t('modal.code')} · ${item.shortName}`}>{t('modal.code')}</summary>
                <code>{item.code}</code>
              </details>
            </article>
          )
        })}
      </div>
    </section>
  )
}
