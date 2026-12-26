import { useState } from 'react'
import { previewBackgroundOptions, crosshairColorPresets } from '../data/previewOptions.js'
import { contrastCopy } from '../seo/mapContrastCopy.js'
import { routePath } from '../seo/routes.js'
import { parseCrosshairCode, updateCrosshairColor } from '../utils/crosshairCode.js'
import { crosshairRects } from '../utils/crosshairRects.js'
import { formatRatio, mapSamples, measureMap } from '../utils/mapContrast.js'

export function ContrastMethod({ locale, open, includeTip }) {
  const copy = contrastCopy[locale]
  return (
    <details className="contrast-method" open={open || undefined}>
      <summary>{copy.method}</summary>
      <p>{includeTip && copy.tip + ' '}{copy.note} <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html#dfn-contrast-ratio">W3C ↗</a></p>
    </details>
  )
}

export default function MapContrast({
  locale, crosshair, compact, background = 'ascent', onBackgroundChange, onColorChange, onRestoreColor, onCopy, copiedId, staticMap, t, entryState,
}) {
  const copy = contrastCopy[locale]
  const map = previewBackgroundOptions.find(option => option.value === background)
  const parsed = parseCrosshairCode(crosshair.code, { fallbackColor: crosshair.color })
  const rects = crosshairRects(parsed, 1)
  const { ratios, lowest } = measureMap(background, parsed.color)
  const codeKey = 'contrast-' + crosshair.id
  return (
    <section className="map-check" id="map-contrast" aria-label={copy.title}>
      <div className="map-check-controls">
        {!compact && <><h2>{copy.title}</h2><p>{copy.tip}</p></>}
        <div className="contrast-selection">
          <strong>{crosshair.shortName} · {parsed.color.toUpperCase()}</strong>
          {!staticMap && <button className="contrast-reset" type="button" disabled={!onRestoreColor}
            onClick={onRestoreColor || undefined}>{t('preview.restoreColor')}</button>}
        </div>
        {parsed.approximate && <small>{t('integrity.approximate')}</small>}
        {staticMap ? <span>{t('maps.ascent')}</span> : (
          <>
            <div className="contrast-maps" role="group" aria-label={t('preview.background')}>
              {previewBackgroundOptions.map(option => (
                <button type="button" key={option.value} aria-pressed={background === option.value}
                  onClick={() => onBackgroundChange(option.value)}>{t(`maps.${option.value}`)}</button>
              ))}
            </div>
            <div className="crosshair-color-options" role="group" aria-label={t('preview.crosshairColor')}>
              {crosshairColorPresets.map(option => (
                <button type="button" key={option.key} aria-pressed={option.key === parsed.colorKey}
                  className={option.key === parsed.colorKey ? 'is-selected' : undefined}
                  onClick={() => onColorChange(option)}
                  aria-label={t(`colors.${option.key}`)} title={t(`colors.${option.key}`)}>
                  <span style={{ background: option.hex }} />
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      <div className="map-check-results">
        <div className="contrast-samples" aria-live="polite" aria-atomic="true">
          {mapSamples[background].map(({ x, y }, i) => (
            <div key={i} className={i === lowest ? 'weakest' : undefined}>
              <div className="trial-window">
                <img src={staticMap || map.image} alt="" width="914" height="514" loading="lazy" decoding="async"
                  style={{ marginLeft: -x, marginTop: -y }} />
                <svg width="96" height="96" viewBox="-48 -48 96 96" aria-hidden="true" shapeRendering="crispEdges">
                  {rects.map(({ opacity, ...rect }, j) => <rect key={j} {...rect} fillOpacity={opacity} />)}
                </svg>
              </div>
              <span>{copy.samples[background][i]}</span>
              <b>{formatRatio(ratios[i], locale)}</b>
              {i === lowest && <small>{copy.lowest}</small>}
            </div>
          ))}
        </div>
        <div className="contrast-actions">
          {onCopy && <button type="button" className="footprint-copy"
            onClick={() => onCopy(crosshair, { interactionSource: 'crosshair_comparison' })}>
            {copiedId === crosshair.id ? t('actions.copiedShort') : copy.fullCode}
          </button>}
          <a href={routePath(locale, { type: 'article', articleKey: 'colors' }) + '#color-comparison-title'}>{copy.guide} →</a>
        </div>
        <details className="contrast-code" data-entry-code={codeKey} open={entryState?.codes.has(codeKey) || undefined}>
          <summary>{t('modal.code')}</summary><code>{crosshair.code}</code>
        </details>
        <ContrastMethod locale={locale} open={entryState?.contrastOpen} includeTip={compact} />
      </div>
    </section>
  )
}

// Keep the regular preview and code first. Each profile's summary reflects
// its current color and map, even when the full comparison is collapsed.
export function ProfileContrast(props) {
  const { crosshair, locale, background = 'ascent', entryState, t } = props
  const copy = contrastCopy[locale]
  const parsed = parseCrosshairCode(crosshair.code, { fallbackColor: crosshair.color })
  const { ratios, lowest } = measureMap(background, parsed.color)
  return (
    <details className="profile-contrast" open={entryState?.profileContrastOpen || undefined}>
      <summary>
        {copy.title}
        <span>{parsed.approximate ? t('integrity.approximate') : [
          t(`maps.${background}`), copy.lowest, copy.samples[background][lowest], formatRatio(ratios[lowest], locale),
        ].join(' · ')}</span>
      </summary>
      <MapContrast {...props} compact />
    </details>
  )
}

// The collection tries one shape in isolation. Home uses the existing workspace's selection.
export function VisibilityCheck({ crosshair, ...props }) {
  const [background, setBackground] = useState('ascent')
  const [color, setColor] = useState(null)
  const item = color ? { ...crosshair, color: color.hex, colorKey: color.key,
    code: updateCrosshairColor(crosshair.code, { preset: color.preset }) } : crosshair
  return <MapContrast {...props} compact crosshair={item} background={background}
    onBackgroundChange={setBackground} onColorChange={setColor} onRestoreColor={color && (() => setColor(null))}
    copiedId={props.copiedId === item.code ? item.id : null}
    onCopy={props.onCopy && ((selected, options) => props.onCopy(selected, { ...options, feedbackKey: selected.code }))} />
}
