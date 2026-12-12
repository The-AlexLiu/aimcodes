import { useEffect, useRef, useState } from 'react'
import { createTranslator } from '../i18n/translations.js'
import CrosshairCanvas from './CrosshairCanvas.jsx'
import { previewBackgroundOptions } from '../data/previewOptions.js'
import { routePath } from '../seo/routes.js'
import { copyText } from '../utils/share.js'
import { updateCrosshairColor } from '../utils/crosshairCode.js'

function HexValue({ color, input, t }) {
  const [status, setStatus] = useState('idle')
  const valueRef = useRef(null)
  const timer = useRef()
  const value = color.hex.slice(1).toUpperCase()
  const label = status === 'copied' ? t('actions.copiedShort') : input.action

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copyHex() {
    window.clearTimeout(timer.current)
    try {
      await copyText(value)
      setStatus('copied')
      timer.current = window.setTimeout(() => setStatus('idle'), 2000)
    } catch {
      setStatus('manual')
      if (valueRef.current) window.getSelection()?.selectAllChildren(valueRef.current)
    }
  }

  return (
    <>
      <div className="color-hex">
        <code>#<span ref={valueRef}>{value}</span></code>
        <button type="button" onClick={copyHex} aria-label={`${label} · ${color.name} ${value}`}>{label}</button>
      </div>
      <span role="status" className="color-hex-status">
        {status === 'manual' ? input.manual : status === 'copied' ? `${label} · ${value}` : ''}
      </span>
    </>
  )
}

export default function CrosshairColorComparison({ locale, crosshair, comparison, staticMap, StaticPreview }) {
  const [background, setBackground] = useState('ascent')
  if (!crosshair) return null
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
          const item = { ...crosshair, code, color: color.hex, colorKey: key }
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
              <a href={href} aria-label={`${comparison.openLabel} · ${color.name}`}>{comparison.openLabel} →</a>
            </article>
          )
        })}
      </div>
    </section>
  )
}
