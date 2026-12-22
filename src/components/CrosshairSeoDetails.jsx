import { crosshairSettingRows } from '../seo/crosshairSettings.js'
import { seoCopy } from '../seo/content.js'
import { collectionCopy } from '../seo/collectionContent.js'
import { collectionKeysForCrosshair, routePath } from '../seo/routes.js'
import FootprintComparison from './FootprintComparison.jsx'
import { reviewCopy } from '../seo/octoberReviewContent.js'
import { fitLabels, profileFit } from '../seo/profileFit.js'
import { profileAlternatives } from '../utils/profileAlternatives.js'
import { comparisonParams } from '../utils/previewFootprint.js'

const sourceLabels = Object.freeze({
  en: 'Code source',
  es: 'Fuente del código',
  'pt-BR': 'Fonte do código',
  'zh-CN': '代码来源',
  ja: 'コードの出典',
})

function ProfileChoices({ crosshair, items, locale, background, details }) {
  const labels = fitLabels[locale]
  const { options } = profileAlternatives(crosshair)
  const original = items.find(item => item.id === crosshair.id)
  const color = original.code !== crosshair.code ? crosshair.colorKey : undefined
  const edit = new URLSearchParams({ profile: crosshair.id })
  if (color) edit.set('color', color)
  const generator = routePath(locale, { type: 'tool', toolKey: 'generator' })
  const comparison = routePath(locale, { type: 'tool', toolKey: 'comparison' })
  return (
    <>
      <article className="profile-choices">
        <h2>{labels.size}</h2>
        <p>{details.bestFor}</p>
        <p>{details.tradeoff}</p>
        <a className="profile-edit" href={generator + '#' + edit}>{labels.edit} →</a>
      </article>
      <article className="profile-choices">
        <h2>{labels.compare}</h2>
        <div className="profile-options">
          {options.map(({ id, field, before, after }) => {
            const other = items.find(item => item.id === id)
            const params = comparisonParams([crosshair, other], 6, background, color)
            return (
              <a href={comparison + '#' + params} key={id}>
                <span>{labels[field][Number(after > before)]}<small>{other.shortName}</small></span>
                <strong>{before} → {after} px</strong>
              </a>
            )
          })}
        </div>
        <p>{labels.note}</p>
      </article>
    </>
  )
}

export default function CrosshairSeoDetails({ crosshair, items, locale, background, methodOpen, changesOpen, onCopy, copiedId, t, snapshot = false }) {
  const labels = seoCopy(locale).detail
  const details = profileFit(locale, crosshair)
  const rows = crosshairSettingRows(crosshair, locale)
  const relatedCollections = collectionKeysForCrosshair(crosshair.id)

  return (
    <section className="seo-detail-content" aria-label={labels.code}>
      {!snapshot && <div className="seo-code-panel">
        <div>
          <span>{labels.code}</span>
          <code title={crosshair.code}>{crosshair.code}</code>
        </div>
      </div>}
      {crosshair.sourceUrl && crosshair.sourceName && (
        <p className="seo-detail-source">
          <span>{sourceLabels[locale] || sourceLabels.en}</span>
          <a href={crosshair.sourceUrl} target="_blank" rel="noreferrer">{crosshair.sourceName}</a>
          {crosshair.sourceCheckedAt && <>
            <span>{reviewCopy(locale).sourceDate}: <time dateTime={crosshair.sourceCheckedAt}>{crosshair.sourceCheckedAt}</time></span>
            {crosshair.isPro && <span>{reviewCopy(locale).sourceNote}</span>}
          </>}
        </p>
      )}

      <FootprintComparison locale={locale} context="detail" current={crosshair} items={items} snapshot={snapshot}
        background={background} methodOpen={methodOpen} changesOpen={changesOpen} onCopy={onCopy} copiedId={copiedId} t={t} />
      <div className="seo-detail-grid">
        {crosshair.designFamily ? (
          <ProfileChoices crosshair={crosshair} items={items} locale={locale} background={background} details={details} />
        ) : (
          <>
            <article>
              <h2>{labels.bestFor}</h2>
              <p>{details.bestFor}</p>
            </article>
            <article>
              <h2>{labels.tradeoff}</h2>
              <p>{details.tradeoff}</p>
            </article>
          </>
        )}
        <article>
          <h2>{labels.settings}</h2>
          <dl>
            {rows.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
          </dl>
        </article>
        <article>
          <h2>{labels.import}</h2>
          <ol>{labels.importSteps.map((step) => <li key={step}>{step}</li>)}</ol>
        </article>
      </div>
      {relatedCollections.length > 0 && (
        <nav className="seo-detail-context" aria-label={labels.compareStyle}>
          <span>{labels.compareStyle}</span>
          <div>
            {relatedCollections.map((collectionKey) => (
              <a href={routePath(locale, { type: 'collection', collectionKey })} key={collectionKey}>
                {collectionCopy(locale, collectionKey).label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </section>
  )
}
