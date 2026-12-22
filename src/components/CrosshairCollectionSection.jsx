import { useState } from 'react'
import { BrandMark } from './BrandLogo.jsx'
import CatalogControls from './CatalogControls.jsx'
import CrosshairCard from './CrosshairCard.jsx'
import Icon from './Icon.jsx'
import { funnyGridTitle } from '../seo/collectionLabels.js'
import { seoCopy } from '../seo/content.js'
import { routePath } from '../seo/routes.js'
import { collectionChoices } from '../seo/collectionChoices.js'

export default function CrosshairCollectionSection({
  locale,
  route,
  displayedCrosshairs,
  openCodes,
  visibleCrosshairs,
  selected,
  copiedId,
  filters,
  recentIds,
  activeFilter,
  catalogSort,
  catalogPageSize,
  onSelect,
  onCopy,
  onFilterChange,
  onSortChange,
  onRandom,
  onLoadMore,
  onClear,
  t,
}) {
  const circleList = locale === 'en' && route.type === 'collection' && route.collectionKey === 'circle'
  const isHome = route.type === 'home'
  const choices = route.type === 'collection' && collectionChoices(locale, route.collectionKey, displayedCrosshairs)
  const [selection, setSelection] = useState(null)
  const group = selection?.key === route.collectionKey ? selection?.index : undefined
  const gallery = choices?.groups?.[group]?.items || displayedCrosshairs
  const count = route.type === 'catalog' ? visibleCrosshairs.length : gallery.length

  return (
    <section className={`collection-section ${isHome ? 'is-home' : route.type === 'catalog' ? 'is-catalog' : ''}`}
      id="collection" tabIndex={route.collectionKey === 'funny' ? -1 : undefined} aria-labelledby="crosshair-collection-title">
      {route.type === 'collection' ? (
        <div className="catalog-summary">
          <h2 id="crosshair-collection-title">{circleList ? 'All circle crosshairs' : route.collectionKey === 'funny' ? funnyGridTitle(locale) : t('collection.title')}</h2>
          <span aria-live="polite">{t(count === 1 ? 'collection.countOne' : 'collection.countMany', { count })}</span>
          <button type="button" onClick={() => onRandom(gallery, 'collection_random')}>
            <Icon name="rotate" size={16} /> {t('actions.random')}
          </button>
        </div>
      ) : (
        <div className="collection-heading">
          <div className="collection-title-block">
            <BrandMark compact />
            <div>
              <h2 id="crosshair-collection-title">{isHome ? seoCopy(locale).home.popular : route.type === 'catalog' ? seoCopy(locale).catalog.gridTitle : seoCopy(locale).detail.related}</h2>
              <p>{isHome ? seoCopy(locale).home.popularBody : route.type === 'catalog' ? seoCopy(locale).catalog.gridBody : t('collection.subtitle')}</p>
              {isHome && (
                <div className="home-collection-actions">
                  <span>{t(count === 1 ? 'collection.countOne' : 'collection.countMany', { count })}</span>
                  <a className="collection-view-all" href={`${routePath(locale)}funny-crosshairs/`}>{seoCopy(locale).home.popularAction}</a>
                </div>
              )}
            </div>
          </div>
          {!isHome && (
            <div className="collection-meta">
              <span>{t(count === 1 ? 'collection.countOne' : 'collection.countMany', { count })}</span>
              {route.type === 'crosshair' && (
              <button type="button" onClick={() => onRandom(displayedCrosshairs, 'related_random')}>
                <Icon name="rotate" size={15} /> {t('actions.random')}
              </button>
              )}
            </div>
          )}
        </div>
      )}

      {route.type === 'catalog' && (
        <CatalogControls
          locale={locale}
          filters={filters}
          recentIds={recentIds}
          activeFilter={activeFilter}
          catalogSort={catalogSort}
          resultCount={visibleCrosshairs.length}
          onFilterChange={onFilterChange}
          onSortChange={onSortChange}
          onRandom={() => onRandom(visibleCrosshairs, 'catalog_random')}
          t={t}
        />
      )}

      {choices && (
        <div className="collection-choices">
          <p>{choices.hint}</p>
          <div role="group" aria-labelledby="crosshair-collection-title">
            <button type="button" aria-pressed={group === undefined} onClick={() => setSelection(null)}>
              {choices.all} <span>{displayedCrosshairs.length}</span>
            </button>
            {choices.groups.map(({ label, items }, index) => (
              <button type="button" key={label} aria-pressed={index === group}
                onClick={() => setSelection({ key: route.collectionKey, index })}>
                {label} <span>{items.length}</span>
              </button>
            ))}
          </div>
          {choices.moreDots && <a href={routePath(locale, { type: 'collection', collectionKey: 'dot' })}>{choices.moreDots} →</a>}
        </div>
      )}
      {gallery.length > 0 ? (
        <>
          <div className="crosshair-grid">
            {gallery.map((item) => (
              <CrosshairCard codeOpen={openCodes?.has(item.id)} showCode={isHome || route.collectionKey === 'funny'} key={item.id} crosshair={item} href={routePath(locale, { type: 'crosshair', crosshairId: item.id })} selected={route.type !== 'catalog' && route.type !== 'collection' && selected.id === item.id} copied={copiedId === item.id} onSelect={onSelect} onCopy={onCopy} t={t} />
            ))}
          </div>
          {route.type === 'catalog' && displayedCrosshairs.length < visibleCrosshairs.length && (
            <div className="catalog-load-more">
              <span>{t('catalogUx.showing', { shown: displayedCrosshairs.length, total: visibleCrosshairs.length })}</span>
              <button type="button" onClick={() => onLoadMore(catalogPageSize)}>{t('catalogUx.loadMore')}</button>
            </div>
          )}
        </>
      ) : (
        <div className="empty-state">
          <span className="empty-crosshair">+</span>
          <h3>{t('empty.filteredTitle')}</h3>
          <p>{t('empty.filteredBody')}</p>
          <button type="button" onClick={onClear}>{t('actions.clear')}</button>
        </div>
      )}
    </section>
  )
}
