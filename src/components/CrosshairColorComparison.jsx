import { useState } from 'react'
import { createTranslator } from '../i18n/translations.js'
import { ContrastMethod } from './MapContrast.jsx'
import { contrastCopy } from '../seo/mapContrastCopy.js'
import { formatRatio, measureMap } from '../utils/mapContrast.js'
import CrosshairCanvas from './CrosshairCanvas.jsx'
import { previewBackgroundOptions } from '../data/previewOptions.js'
import { routePath } from '../seo/routes.js'
import HexValue from './HexValue.jsx'
import { updateCrosshairColor } from '../utils/crosshairCode.js'

export default function CrosshairColorComparison({ locale, crosshair, comparison, staticMap, StaticPreview, onCopy, copiedId, entryState }) {
  const [background, setBackground] = useState('ascent')
  if (!crosshair) return null
  const copy = contrastCopy[locale]
  const t = createTranslator(locale)
  const map = previewBackgroundOptions.find((item) => item.value === background) || previewBackgroundOptions[0]
  return (
    <section className="color-comparison" aria-labelledby="color-comparison-title">
      <h2 id="color-comparison-title">{comparison.title}</h2>
      <p>{comparison.body}</p>
      <p>{comparison.input.tip}</p>
      {staticMap ? <p>{comparison.mapLabel} · {t('maps.ascent')}</p> : <label className="tool-field">
        <span>{comparison.mapLabel}</span>
        <select value={background} onChange={(event) => setBackground(event.target.value)}>
          {previewBackgroundOptions.map((option) => <option key={option.value} value={option.value}>{t(`maps.${option.value}`)}</option>)}
        </select>
      </label>}
      <div className="color-comparison-grid">
        {comparison.variants.map((color) => {
          const key = color.key
          const code = updateCrosshairColor(crosshair.code, { preset: color.preset })
          const item = { ...crosshair, code, color: color.hex, colorKey: key, name: t('preview.colorVariant', { name: crosshair.shortName, color: color.name }) }
          const { ratios, lowest } = measureMap(background, color.hex)
          const codeKey = 'color-' + key
          const copyLabel = copiedId === codeKey ? t('actions.copiedShort') : copy.fullCode
          const href = `${routePath(locale, { type: 'crosshair', crosshairId: crosshair.id })}?color=${key}&mapa=${background}`
          return (
            <article key={key}>
              <h3>{color.name}</h3>
              {staticMap ? <div className="color-hex"><code>{color.hex.toUpperCase()}</code></div>
                : <HexValue color={color} input={comparison.input} t={t} />}
              <div className="tool-preview-frame">
                <img src={staticMap || map.image} width="914" height="514" alt={t(`maps.${map.value}`)} loading="lazy" />
                {StaticPreview ? <StaticPreview crosshair={item} scale={1.25} />
                  : <CrosshairCanvas crosshair={item} scale={1.25} label={`${crosshair.shortName} · ${color.name}`} />}
              </div>
              <span className="color-minimum" aria-live="polite">
                {copy.lowest} · {copy.samples[background][lowest]} · {formatRatio(ratios[lowest], locale)}
              </span>
              {onCopy && <button type="button" className="footprint-copy" aria-label={copyLabel + ' · ' + color.name}
                onClick={() => onCopy(item, { interactionSource: 'crosshair_comparison', feedbackKey: codeKey })}>
                {copyLabel}
              </button>}
              <details className="contrast-code" data-entry-code={codeKey} open={entryState?.codes.has(codeKey) || undefined}>
                <summary>{t('modal.code')}</summary>
                <code>{code}</code>
              </details>
              <a href={href} aria-label={`${comparison.openLabel} · ${color.name}`}>{comparison.openLabel} →</a>
            </article>
          )
        })}
      </div>
      <ContrastMethod locale={locale} open={entryState?.contrastOpen} />
      <a className="collection-guide" href={routePath(locale, { type: 'collection', collectionKey: 'visibility' }) + '#map-contrast'}>
        {copy.title} →
      </a>
    </section>
  )
}
