import { useState } from 'react'
import { VisibilityCheck } from './MapContrast.jsx'
import FootprintComparison from './FootprintComparison.jsx'
import ProfileTrial from './ProfileTrial.jsx'
import CrosshairCard from './CrosshairCard.jsx'
import SeoEntryHelp from './SeoEntryHelp.jsx'
import { routePath } from '../seo/routes.js'
import { collectionCopy } from '../seo/collectionContent.js'
import { canQuickCopy } from '../seo/dotSelectionContent.js'
import { trialCopy } from '../seo/trialCopy.js'
import SeoTopicLinks from './SeoTopicLinks.jsx'
import SeoBreadcrumbs from './SeoBreadcrumbs.jsx'

export default function SeoCollectionIntro({ locale, collectionKey, crosshairs, copiedId, onCopy, onSelect, count, t, entryState, staticMap, Card = CrosshairCard }) {
  const content = collectionCopy(locale, collectionKey)

  const [scene, setScene] = useState('dark')
  const compareScenes = ['small', 'oneTap', 'best', 'cute', 'horizontal', 'funny'].includes(collectionKey)
  const groups = content.quickPickGroups || [{ title: content.quickPicksTitle, picks: content.quickPicks }]

  const hasTool = ['visibility', 'pink'].includes(collectionKey)
  const hasPreviews = content.featuredCodes || groups.some(group => group.layout === 'cards')

  return (
    <section className={`seo-page-intro is-collection${collectionKey === 'funny' ? ' is-funny' : ''}${hasPreviews ? ' has-previews' : ''}${hasTool ? ' has-tool' : ''}`}>
      <SeoBreadcrumbs locale={locale} section="crosshairs" current={hasPreviews || hasTool ? content.label : content.title} />

      <h1>{content.title}</h1>
      <p>{content.intro}</p>
      {['pink', 'funny'].includes(collectionKey) && (
        <a className="collection-jump" href={collectionKey === 'pink' ? '#trial' : '#collection'}>
          {trialCopy[locale].shortcuts[collectionKey]} ↓
        </a>
      )}
      {collectionKey === 'visibility' && (
        <VisibilityCheck locale={locale} t={t} crosshair={crosshairs.find(item => item.id === 'tenz')}
          staticMap={staticMap} onCopy={onCopy} copiedId={copiedId} entryState={entryState} />
      )}
      {content.featuredCodes && (
        <section className="article-featured-codes collection-code-picks">
          <h2>{content.featuredCodes.title}</h2>
          <div>
            {content.featuredCodes.picks.map(({ id, shape }) => {
              const item = crosshairs.find((crosshair) => crosshair.id === id)
              return item && (
                <Card key={id} crosshair={item} shapeLabel={shape} showCode codeOpen={entryState?.codes.has(id)}
                  href={routePath(locale, { type: 'crosshair', crosshairId: id })}
                  copied={copiedId === id} onSelect={onSelect} onCopy={onCopy} t={t} />
              )
            })}
          </div>
          <div className="circle-next-actions">
            <a className="secondary-button circle-browse-all" href="#collection">Browse all {count} circle crosshairs ↓</a>
            <a href={routePath(locale, { type: 'guide' })}>How to import a code</a>
          </div>
        </section>
      )}
      {content.quickPicks?.length > 0 && (
        groups.map((group) => group.layout === 'cards' ? (
          <section key={group.title} className="article-featured-codes collection-code-picks" data-scene={compareScenes ? scene : undefined}>
            <h2>{group.title}</h2>
            {compareScenes && (
              <header className="shortlist-scene">
                <span>{t('maps.ascent')} · 1×</span>
                {onCopy ? (
                  <div role="group" aria-label={t('preview.mapAlt', { map: t('maps.ascent') })}>
                    {['dark', 'light'].map(option => (
                      <button type="button" key={option} aria-pressed={scene === option} onClick={() => setScene(option)}>
                        {trialCopy[locale][option]}
                      </button>
                    ))}
                  </div>
                ) : <strong>{trialCopy[locale][scene]}</strong>}
              </header>
            )}
            <div>{group.picks.map((pick) => {
              const item = crosshairs.find((crosshair) => crosshair.id === pick.id)
              return item && <Card key={pick.id} crosshair={item} codeOpen={entryState?.codes.has(pick.id)}
                displayName={pick.label} shapeLabel={pick.reason} showCode
                href={routePath(locale, { type: 'crosshair', crosshairId: pick.id })}
                copied={copiedId === pick.id} onSelect={onSelect} onCopy={onCopy} t={t} />
            })}</div>
            {content.dashLink && (
              <a className="collection-guide" href={routePath(locale, { type: 'article', articleKey: 'stretched' }) + '#trial'}>{content.dashLink} →</a>
            )}
            {content.dotLink && (
              <a className="collection-guide" href={routePath(locale, { type: 'collection', collectionKey: 'dot' })}>{content.dotLink} →</a>
            )}
            {group.guide && (
              <>
                <a className="collection-guide" href={routePath(locale, { type: 'article', articleKey: 'makeDot' })}>{group.guide} →</a>
                {collectionKey === 'dot' && <a className="collection-jump" href="#trial">{trialCopy[locale].shortcuts.dot} ↓</a>}
              </>
            )}
          </section>
        ) : <section key={group.title} className="seo-quick-picks" aria-label={group.title}>
          <h2>{group.title}</h2>
          <ul>{group.picks.map((pick) => {
            const crosshair = (pick.showCode || canQuickCopy(collectionKey)) && crosshairs.find((item) => item.id === pick.id)
            const copied = copiedId === pick.id
            const codeOpen = entryState?.codes.has(pick.id)
            return (
              <li key={pick.id}>
                <div className={crosshair ? 'seo-quick-pick-actions' : undefined}>
                  <a href={routePath(locale, { type: 'crosshair', crosshairId: pick.id })}>{pick.label}</a>
                  {crosshair && (onCopy ? (
                    <button
                      className="secondary-button"
                      type="button"
                      aria-label={t(copied ? 'card.copied' : 'card.copy', { name: crosshair.name })}
                      onClick={() => onCopy(crosshair, { interactionSource: 'catalog_card' })}
                    >
                      {t(copied ? 'actions.copiedShort' : 'actions.copyShort')}
                    </button>
                  ) : pick.showCode ? null : (
                    <details className="card-code" data-entry-code={pick.id}>
                      <summary>{t('modal.code')}</summary>
                      <code>{crosshair.code}</code>
                    </details>
                  ))}
                </div>
                <span>{pick.reason}</span>
                {(pick.showCode || codeOpen) && crosshair && (
                  <details className="card-code" data-entry-code={pick.id} open={codeOpen || undefined}>
                    <summary>{t('modal.code')}</summary>
                    <code>{crosshair.code}</code>
                  </details>
                )}
              </li>
            )
          })}</ul>
        </section>)
      )}
      {['dot', 'best'].includes(collectionKey) && <SeoEntryHelp locale={locale} />}
      <FootprintComparison locale={locale} context={collectionKey} items={crosshairs} snapshot={!onCopy} methodOpen={entryState?.methodOpen} changesOpen={entryState?.changesOpen}
        t={t} onCopy={hasPreviews ? undefined : onCopy} copiedId={copiedId} />
      {['dot', 'pink'].includes(collectionKey) && (
        <ProfileTrial mode={collectionKey} key={collectionKey} locale={locale} staticMap={staticMap} onCopy={onCopy}
          copiedId={copiedId} t={t} entryState={entryState} />
      )}
      {!content.featuredCodes && <SeoTopicLinks initiallyOpen={entryState?.topicsOpen} locale={locale} activeCollection={collectionKey} collectionKeys={content.introCollectionKeys} />}
    </section>
  )
}
