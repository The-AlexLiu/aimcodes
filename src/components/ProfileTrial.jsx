import { useState } from 'react'
import ascent from '../assets/maps/ascent.jpg'
import { trialCopy } from '../seo/trialCopy.js'
import { parseCrosshairCode } from '../utils/crosshairCode.js'
import { crosshairRects } from '../utils/crosshairRects.js'
import { trials, trialCode } from '../utils/profileTrial.js'

function Options({ label, options, labels, value, onChange, swatches, interactive }) {
  return (
    <div className="trial-row">
      <span>{label}</span>
      {interactive ? (
        <div role="group" aria-label={label}>
          {options.map((option, i) => (
            <button type="button" key={option} aria-pressed={value === option} onClick={() => onChange(option)}>
              {swatches && <i aria-hidden="true" style={{ backgroundColor: option }} />}
              {labels?.[i] ?? option}
            </button>
          ))}
        </div>
      ) : <strong>{labels?.[options.indexOf(value)] ?? value}</strong>}
    </div>
  )
}

// Match the same exact two points of the 914×514 Ascent image at every
// viewport width. The zoom panel enlarges the original 1× pixels, outline included.
function Samples({ map, parsed, copy }) {
  const rects = crosshairRects(parsed, 1)
  return (
    <div className="trial-samples">
      {[[copy.light, 182, 58], [copy.dark, 618, 332], ['4×']].map(([label, x, y]) => (
        <div key={label}>
          <div className="trial-window">
            {x && <img src={map} alt="" width="914" height="514" loading="lazy" decoding="async"
              style={{ marginLeft: -x, marginTop: -y }} />}
            <svg width="96" height="96" viewBox={x ? '-48 -48 96 96' : '-12 -12 24 24'} aria-hidden="true" shapeRendering="crispEdges">
              {rects.map(({ opacity, ...rect }, i) => <rect key={i} {...rect} fillOpacity={opacity} />)}
            </svg>
          </div>
          <span>{label}{x && ' · 1×'}</span>
        </div>
      ))}
    </div>
  )
}

export default function ProfileTrial({ mode, locale, staticMap, onCopy, copiedId, t, entryState }) {
  const copy = trialCopy[locale]
  const [title, hint, variantLabel] = copy[mode]
  const { variants, colors, initial, outline: firstOutline } = trials[mode]
  const [variant, setVariant] = useState(variants[initial])
  const [color, setColor] = useState(colors[mode === 'pink' ? 1 : 0])
  const [outline, setOutline] = useState(firstOutline)
  const [lastCopy, setLastCopy] = useState(null)
  const code = trialCode(mode, variant, color, outline)
  const parsed = parseCrosshairCode(code)
  const name = mode === 'pink' ? copy.shapes[variants.indexOf(variant)] : variantLabel + ' ' + variant
  const item = { id: 'tool-custom', shortName: name, name, category: 'custom', color: parsed.color, colorKey: parsed.colorKey, code }
  const copied = copiedId === item.id && lastCopy === code
  const summary = [name, color, mode !== 'pink' && (outline ? copy.outline : copy.plain)].filter(Boolean).join(' · ')
  const action = t(copied ? 'actions.copiedShort' : 'actions.copyShort')
  return (
    <section className="profile-trial" data-trial={mode} id="trial" aria-label={title} tabIndex={-1}>
      <h2>{title}</h2>
      <p>{hint}</p>
      <div className="trial-builder">
        <div className="trial-controls">
          <Options label={variantLabel} options={variants} labels={mode === 'pink' ? copy.shapes : undefined}
            value={variant} onChange={setVariant} interactive={!!onCopy} />
          <Options label={copy.color} options={colors} value={color} onChange={setColor} swatches interactive={!!onCopy} />
          {mode !== 'pink' && (onCopy ? (
            <button className="trial-outline" type="button" aria-pressed={outline} onClick={() => setOutline(!outline)}>
              <span aria-hidden="true">{outline ? '✓' : '○'}</span>{copy.outline}
            </button>
          ) : <span>{outline ? copy.outline : copy.plain}</span>)}
        </div>
        <div className="trial-result">
          <Samples map={staticMap || ascent} parsed={parsed} copy={copy} />
          <div className="trial-legend" aria-live="polite">{t('maps.ascent')} · {summary}</div>
          {onCopy && <button type="button" className="trial-copy" aria-label={action + ' · ' + summary} onClick={async () => {
            if (await onCopy(item, { interactionSource: 'crosshair_generator' })) setLastCopy(code)
          }}>{action}</button>}
          <details data-entry-code={item.id} open={entryState?.codes.has(item.id) || undefined}>
            <summary>{copy.result}</summary>
            <code>{code}</code>
          </details>
        </div>
      </div>
    </section>
  )
}
