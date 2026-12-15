import { useState } from 'react'
import { routePath } from '../seo/routes.js'
import { comparisonSettingRows } from '../seo/crosshairSettings.js'
import { footprintCopy } from '../seo/footprintCopy.js'
import { comparisonPair, comparisonParams, previewFootprint, sampleSizes } from '../utils/previewFootprint.js'

function Sample({ drawing, extent, size }) {
  const area = [-extent, -extent, extent * 2, extent * 2].join(' ')
  return (
    <svg aria-hidden="true" viewBox={area} width="112" height="112" className="footprint-sample">
      <rect x={-size / 2} y={-size / 2} width={size} height={size} fill="#abc9db" fillOpacity=".18" />
      <g shapeRendering="crispEdges">
        {drawing.rects.map(({ opacity, ...rect }, i) => <rect key={i} {...rect} fillOpacity={opacity} />)}
      </g>
      <rect x={-size / 2} y={-size / 2} width={size} height={size} fill="none" stroke="#191f27"
        vectorEffect="non-scaling-stroke" strokeWidth="2" />
      <rect x={-size / 2} y={-size / 2} width={size} height={size} fill="none" stroke="#ffc477"
        vectorEffect="non-scaling-stroke" strokeDasharray="3 3" strokeWidth="1.4" />
    </svg>
  )
}

export default function FootprintComparison({
  locale, context, items, current, pair, snapshot = false, onCopy, copiedId, t,
  background, methodOpen = false, changesOpen = false, onSizeChange, initialSize = sampleSizes[0],
}) {
  const [size, setSize] = useState(initialSize)
  const examples = pair || comparisonPair(items, context, current)
  if (examples.length !== 2 || examples.some(item => !item)) return null

  const selectSize = value => {
    setSize(value)
    onSizeChange?.(value)
  }
  const copy = footprintCopy(locale)
  const differences = comparisonSettingRows(examples, locale)
  const drawings = examples.map(item => previewFootprint(item, size))
  const extent = Math.max(12, ...drawings.map(d => d.extent + 2))
  const changed = current && current.code !== items.find(item => item.id === current.id)?.code
  const params = comparisonParams(examples, size, background, changed ? current.colorKey : undefined)
  const url = routePath(locale, { type: 'tool', toolKey: 'comparison' }) + '#' + params

  return (
    <section className="footprint" aria-label={copy.title}>
      <div className="footprint-head">
        <h2>{copy.title}</h2>
        {snapshot ? <span>{copy.area} · {size}×{size}</span> : (
          <div role="group" aria-label={copy.area} className="footprint-sizes">
            {sampleSizes.map(value => (
              <button key={value} type="button" aria-pressed={value === size}
                onClick={() => selectSize(value)}>{value}×{value}</button>
            ))}
          </div>
        )}
      </div>
      {copy[context] && <p className="footprint-tip">{copy[context]}</p>}
      <div className="footprint-pair" aria-live="polite" aria-atomic="true">
        {examples.map((item, i) => (
          <div key={i} className="footprint-profile">
            <Sample drawing={drawings[i]} extent={extent} size={size} />
            <div>
              {current?.id === item.id || pair ? <strong>{item.shortName}</strong> :
                <a href={routePath(locale, { type: 'crosshair', crosshairId: item.id })}>{item.shortName}</a>}
              <span className="footprint-count"><b>{drawings[i].touched}</b> / {size * size}</span>
              <span>{copy.touched}</span>
              <span className="footprint-track" aria-hidden="true"><i style={{ width: (100 * drawings[i].touched / (size * size)) + '%' }} /></span>
              {onCopy && (
                <button type="button" className="footprint-copy" onClick={() => onCopy(item, { interactionSource: context === 'detail' || context === 'home' ? 'crosshair_comparison' : 'catalog_card' })}
                  aria-label={t(copiedId === item.id ? 'card.copied' : 'card.copy', { name: item.name })}>
                  {t(copiedId === item.id ? 'actions.copiedShort' : 'actions.copyShort')}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      {differences.length > 0 && (
        <details className="footprint-changes" open={changesOpen}>
          <summary>{copy.settings}</summary>
          <table aria-label={copy.settings}>
            <thead><tr><td />{examples.map(item => <th scope="col" key={item.id}>{item.shortName}</th>)}</tr></thead>
            <tbody>{differences.map(([label, a, b]) => (
              <tr key={label}><th scope="row">{label}</th><td>{a}</td><td>{b}</td></tr>
            ))}</tbody>
          </table>
        </details>
      )}
      <div className="footprint-foot">
        <details className="footprint-method" open={methodOpen}><summary>{copy.method}</summary><p>{copy.note}</p></details>
        {!pair && <a href={url}>{copy.view} ↗</a>}
      </div>
    </section>
  )
}
