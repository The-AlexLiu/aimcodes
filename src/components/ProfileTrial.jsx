import { useState } from 'react'
import ascent from '../assets/maps/ascent.jpg'
import { contrastCopy } from '../seo/mapContrastCopy.js'
import { colorInput } from '../seo/octoberReviewContent.js'
import { trialCopy } from '../seo/trialCopy.js'
import { crosshairRects } from '../utils/crosshairRects.js'
import { mapSamples } from '../utils/mapContrast.js'
import { trials, trialStarters, trialPreview } from '../utils/profileTrial.js'
import HexValue from './HexValue.jsx'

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

function DotStarters({ copy, code, onChange }) {
  return (
    <div className="trial-row trial-starters">
      <span>{copy.starters}</span>
      <div role="group" aria-label={copy.starters}>
        {trialStarters.dot.map((starter, index) => (
          <button type="button" key={starter.id} data-trial-preset={starter.id}
            aria-pressed={code === starter.code} onClick={() => onChange(starter)}>
            <i aria-hidden="true" style={{ backgroundColor: starter.color }} />
            {copy.dots[index]}
          </button>
        ))}
      </div>
    </div>
  )
}

function OutlineComparison({ copy, versions, outline, onChange }) {
  return (
    <div className="trial-bounds">
      <span>{copy.bounds}</span>
      <div role="group" aria-label={copy.bounds}>
        {versions.map(({ dimensions, settings }) => {
          const enabled = settings.outline.enabled
          const label = enabled ? copy.outline : copy.plain
          const content = <>{label}<strong>{dimensions}</strong></>
          return onChange ? (
            <button type="button" className="trial-outline" key={label} aria-pressed={outline === enabled}
              onClick={() => onChange(enabled)}>{content}</button>
          ) : <div key={label}>{content}</div>
        })}
      </div>
    </div>
  )
}

// Match the same exact two points of the 914×514 Ascent image at every
// viewport width. The zoom panel enlarges the original 1× pixels, outline included.
function Samples({ map, parsed, copy }) {
  const rects = crosshairRects(parsed, 1)
  return (
    <div className="trial-samples">
      {[[copy.light, mapSamples.ascent[0]], [copy.dark, mapSamples.ascent[2]], ['4×']].map(([label, sample]) => (
        <div key={label}>
          <div className="trial-window">
            {sample && <img src={map} alt="" width="914" height="514" loading="lazy" decoding="async"
              style={{ marginLeft: -sample.x, marginTop: -sample.y }} />}
            <svg width="96" height="96" viewBox={sample ? '-48 -48 96 96' : '-12 -12 24 24'} aria-hidden="true" shapeRendering="crispEdges">
              {rects.map(({ opacity, ...rect }, i) => <rect key={i} {...rect} fillOpacity={opacity} />)}
            </svg>
          </div>
          <span>{label}{sample && ' · 1×'}</span>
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
  const versions = (mode === 'pink' ? [false] : [false, true]).map(enabled => trialPreview(mode, variant, color, enabled))
  const parsed = versions[Number(outline)]
  const { code } = parsed
  const name = mode === 'pink' ? copy.shapes[variants.indexOf(variant)] : variantLabel + ' ' + variant
  const item = { id: 'tool-custom', shortName: name, name, category: 'custom', color: parsed.color, colorKey: parsed.colorKey, code }
  const copied = copiedId === item.id && lastCopy === code
  const summary = [name, color, mode !== 'pink' && (outline ? copy.outline : copy.plain), mode !== 'pink' && parsed.dimensions].filter(Boolean).join(' · ')
  const action = copied ? t('actions.copiedShort') : mode === 'pink' ? contrastCopy[locale].fullCode : t('actions.copyShort')
  return (
    <section className="profile-trial" data-trial={mode} id="trial" aria-label={title} tabIndex={-1}>
      <h2>{title}</h2>
      <p>{hint}</p>
      <div className="trial-builder">
        <div className="trial-controls">
          {mode === 'dot' && onCopy && <DotStarters copy={copy} code={code} onChange={starter => {
            setVariant(starter.variant)
            setColor(starter.color)
            setOutline(starter.outline)
          }} />}
          <Options label={variantLabel} options={variants} labels={mode === 'pink' ? copy.shapes : undefined}
            value={variant} onChange={setVariant} interactive={!!onCopy} />
          <Options label={copy.color} options={colors} value={color} onChange={setColor} swatches interactive={!!onCopy} />
          {mode === 'pink' && onCopy && (
            <div className="trial-hex">
              <HexValue key={color} color={{ hex: color, name: copy.color }} input={colorInput[locale]} t={t} />
            </div>
          )}
        </div>
        <div className="trial-result">
          <Samples map={staticMap || ascent} parsed={parsed} copy={copy} />
          {mode !== 'pink' && <OutlineComparison copy={copy} versions={versions} outline={outline} onChange={onCopy && setOutline} />}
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
