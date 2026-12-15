import { VETO_GENERATOR_SETTINGS } from '../data/vetoCrosshair.js'
import { VYSE_GENERATOR_SETTINGS } from '../data/vyseCrosshair.js'
import { DEADLOCK_GENERATOR_SETTINGS } from '../data/deadlockCrosshair.js'
import { KILLJOY_GENERATOR_SETTINGS } from '../data/killjoyCrosshair.js'
import { CYPHER_GENERATOR_SETTINGS } from '../data/cypherCrosshair.js'
import { MIKS_GENERATOR_SETTINGS } from '../data/miksCrosshair.js'
import { HARBOR_GENERATOR_SETTINGS } from '../data/harborCrosshair.js'
import { CLOVE_GENERATOR_SETTINGS } from '../data/cloveCrosshair.js'

import { GEKKO_GENERATOR_SETTINGS } from '../data/gekkoCrosshair.js'
import { FADE_GENERATOR_SETTINGS } from '../data/fadeCrosshair.js'
import { ASTRA_GENERATOR_SETTINGS } from '../data/astraCrosshair.js'
import { TEJO_GENERATOR_SETTINGS } from '../data/tejoCrosshair.js'
import { KAYO_GENERATOR_SETTINGS } from '../data/kayoCrosshair.js'
import { SKYE_GENERATOR_SETTINGS } from '../data/skyeCrosshair.js'
import { BREACH_GENERATOR_SETTINGS } from '../data/breachCrosshair.js'
import { SOVA_GENERATOR_SETTINGS } from '../data/sovaCrosshair.js'
import { ISO_GENERATOR_SETTINGS } from '../data/isoCrosshair.js'
import { WAYLAY_GENERATOR_SETTINGS } from '../data/waylayCrosshair.js'
import { NEON_GENERATOR_SETTINGS } from '../data/neonCrosshair.js'
import { YORU_GENERATOR_SETTINGS } from '../data/yoruCrosshair.js'
import { REYNA_GENERATOR_SETTINGS } from '../data/reynaCrosshair.js'
import { JETT_GENERATOR_SETTINGS } from '../data/jettCrosshair.js'
import { RAZE_GENERATOR_SETTINGS } from '../data/razeCrosshair.js'
import { CHAMBER_GENERATOR_SETTINGS } from '../data/chamberCrosshair.js'


import { BRIMSTONE_GENERATOR_SETTINGS } from '../data/brimstoneCrosshair.js'
import { OMEN_GENERATOR_SETTINGS } from '../data/omenCrosshair.js'
import { VIPER_GENERATOR_SETTINGS } from '../data/viperCrosshair.js'
import { PHOENIX_GENERATOR_SETTINGS } from '../data/phoenixCrosshair.js'
import { SAGE_GENERATOR_SETTINGS } from '../data/sageCrosshair.js'
import { useEffect, useMemo, useRef, useState } from 'react'
import { comparisonParams, readComparison } from '../utils/previewFootprint.js'
import FootprintComparison from './FootprintComparison.jsx'
import CrosshairCanvas from './CrosshairCanvas.jsx'
import { HUSH_GENERATOR_SETTINGS } from '../data/hushCrosshair.js'
import SeoBreadcrumbs from './SeoBreadcrumbs.jsx'
import { crosshairColorPresets, previewBackgroundOptions } from '../data/previewOptions.js'
import { decoderError, decoderHelp } from '../seo/decoderHelp.js'
import { decoderExampleId, decodedSettingRows } from '../seo/crosshairSettings.js'
import { seoToolCopy } from '../seo/toolContent.js'
import { routePath } from '../seo/routes.js'
import { reviewCopy } from '../seo/octoberReviewContent.js'
import { generateCrosshairCode, parseCrosshairCode } from '../utils/crosshairCode.js'

const uiCopy = {
  en: {
    map: 'Map scene', code: 'Crosshair code', paste: 'Paste a profile code', valid: 'Primary settings decoded', invalid: 'This code cannot be read. Check whether a section is missing.', copy: 'Copy code', left: 'Left crosshair', right: 'Right crosshair', settings: 'Shape the crosshair', color: 'Color', outline: 'Outline', centerDot: 'Center dot', inner: 'Inner lines', outer: 'Outer lines', opacity: 'Opacity', length: 'Length', verticalLength: 'Vertical length', thickness: 'Thickness', offset: 'Offset', size: 'Size', movement: 'Movement error', firing: 'Firing error', preview: 'Map preview', decoded: 'What the code contains', on: 'On', off: 'Off', generatorNote: 'Copy it, then give it a few shots in the range.', comparisonNote: 'Same map, same scale. Your eyes can judge the shape without the background getting in the way.', codeHelp: 'Paste the whole string—do not miss the beginning, ending, or separators.', finder: 'Still not sure?', finderAction: 'Let the crosshair finder pick one', faq: 'Common questions',
    maps: { ascent: 'Ascent', haven: 'Haven', bind: 'Bind' }, colors: { white: 'White', green: 'Green', cyan: 'Cyan', yellow: 'Yellow', red: 'Red', pink: 'Pink', custom: 'Custom' },
  },
  es: {
    map: 'Mapa de prueba', code: 'Código de mira', paste: 'Pega un código de perfil', valid: 'Ajustes principales decodificados', invalid: 'No podemos leer este código. Revisa si falta una parte.', copy: 'Copiar código', left: 'Mira izquierda', right: 'Mira derecha', settings: 'Dale forma a la mira', color: 'Color', outline: 'Contorno', centerDot: 'Punto central', inner: 'Líneas interiores', outer: 'Líneas exteriores', opacity: 'Opacidad', length: 'Longitud', verticalLength: 'Longitud vertical', thickness: 'Grosor', offset: 'Separación', size: 'Tamaño', movement: 'Error de movimiento', firing: 'Error de disparo', preview: 'Prueba en el mapa', decoded: 'Qué contiene el código', on: 'Sí', off: 'No', generatorNote: 'Cópiala y dispara unas rondas en el campo de tiro.', comparisonNote: 'Mismo mapa y misma escala: aquí decide la forma, no el fondo.', codeHelp: 'Pega la cadena entera, sin perder el principio, el final ni los separadores.', finder: '¿Sigues con dudas?', finderAction: 'Deja que el buscador elija una', faq: 'Preguntas habituales',
    maps: { ascent: 'Ascent', haven: 'Haven', bind: 'Bind' }, colors: { white: 'Blanco', green: 'Verde', cyan: 'Cian', yellow: 'Amarillo', red: 'Rojo', pink: 'Rosa', custom: 'Personalizado' },
  },
  'pt-BR': {
    map: 'Mapa de teste', code: 'Código da mira', paste: 'Cole um código de perfil', valid: 'Configurações primárias decodificadas', invalid: 'Não conseguimos ler este código. Veja se faltou algum trecho.', copy: 'Copiar código', left: 'Mira esquerda', right: 'Mira direita', settings: 'Monte sua mira', color: 'Cor', outline: 'Contorno', centerDot: 'Ponto central', inner: 'Linhas internas', outer: 'Linhas externas', opacity: 'Opacidade', length: 'Comprimento', verticalLength: 'Comprimento vertical', thickness: 'Espessura', offset: 'Espaçamento', size: 'Tamanho', movement: 'Erro de movimento', firing: 'Erro de disparo', preview: 'Teste no mapa', decoded: 'O que existe no código', on: 'Ligado', off: 'Desligado', generatorNote: 'Copie e dê alguns tiros no campo de treino.', comparisonNote: 'Mesmo mapa e mesma escala: aqui quem decide é o formato, não o fundo.', codeHelp: 'Cole a sequência inteira, sem perder começo, fim ou separadores.', finder: 'Ainda na dúvida?', finderAction: 'Deixe o teste escolher uma', faq: 'Dúvidas comuns',
    maps: { ascent: 'Ascent', haven: 'Haven', bind: 'Bind' }, colors: { white: 'Branco', green: 'Verde', cyan: 'Ciano', yellow: 'Amarelo', red: 'Vermelho', pink: 'Rosa', custom: 'Personalizado' },
  },
  'zh-CN': {
    map: '试用地图', code: '准星代码', paste: '把整段准星代码贴进来', valid: '已读取主准星设置', invalid: '这串代码读不出来，检查有没有漏掉一段。', copy: '复制代码', left: '左边准星', right: '右边准星', settings: '怎么长，你来调', color: '准星颜色', outline: '轮廓', centerDot: '中心点', inner: '内线', outer: '外线', opacity: '透明度', length: '长度', verticalLength: '竖线长度', thickness: '粗细', offset: '中心间距', size: '大小', movement: '移动误差', firing: '射击误差', preview: '场景里试试看', decoded: '这串代码调了什么', on: '开', off: '关', generatorNote: '复制后去训练场打几枪，顺手再带进排位。', comparisonNote: '同一张地图、同一个比例，谁更顺眼一眼就能看出来。', codeHelp: '整段代码直接贴进来，别漏头漏尾，也别多带空格。', finder: '还是选不出来？', finderAction: '测一下，让我们帮你挑', faq: '大家常问',
    maps: { ascent: '亚海悬城', haven: '隐世修所', bind: '源工重镇' }, colors: { white: '白色', green: '绿色', cyan: '青色', yellow: '黄色', red: '红色', pink: '粉色', custom: '自定义' },
  },
  ja: {
    map: '試すマップ', code: 'クロスヘアコード', paste: 'プロファイルコードを貼り付ける', valid: 'プライマリの設定を読み取りました', invalid: 'コードを読み取れません。途中で切れていないか確認してください。', copy: 'コードをコピー', left: '左のクロスヘア', right: '右のクロスヘア', settings: 'クロスヘアを調整', color: '色', outline: '輪郭', centerDot: 'センタードット', inner: '内側ライン', outer: '外側ライン', opacity: '不透明度', length: '長さ', verticalLength: '縦の長さ', thickness: '太さ', offset: '中心間隔', size: 'サイズ', movement: '移動エラー', firing: '射撃エラー', preview: 'マップでプレビュー', decoded: 'コードの設定', on: 'オン', off: 'オフ', generatorNote: 'コピーしたら、射撃場で数分試してからランクへ。', comparisonNote: '同じマップ・同じ倍率で、中心の見つけやすさを比べます。', codeHelp: '先頭から末尾まで、空白や説明文を入れずに貼り付けてください。', finder: 'まだ迷っていますか？', finderAction: '反応速度テストで選ぶ', faq: 'よくある質問',
    maps: { ascent: 'アセント', haven: 'ヘイヴン', bind: 'バインド' }, colors: { white: '白', green: '緑', cyan: 'シアン', yellow: '黄', red: '赤', pink: 'ピンク', custom: 'カスタム' },
  },
}

function asToolItem(code, parsed, name = 'AimCodes generated') {
  return {
    // Never use part of a pasted profile as an analytics identifier.
    id: 'tool-custom',
    shortName: name,
    name,
    description: '',
    category: 'custom',
    color: parsed.color,
    colorKey: parsed.colorKey,
    code,
  }
}

function Preview({ item, background, label, copy }) {
  const map = previewBackgroundOptions.find((option) => option.value === background) || previewBackgroundOptions[0]
  const mapName = copy.maps[map.value] || map.label
  return (
    <div className="tool-preview-frame">
      <img src={map.image} width="914" height="514" alt={mapName} />
      {item ? <CrosshairCanvas crosshair={item} scale={1.25} label={label} /> : <div className="tool-preview-empty" aria-label={label}>?</div>}
      <span>{mapName}</span>
    </div>
  )
}

function MapPicker({ copy, value, onChange }) {
  return (
    <label className="tool-field">
      <span>{copy.map}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {previewBackgroundOptions.map((option) => <option key={option.value} value={option.value}>{copy.maps[option.value] || option.label}</option>)}
      </select>
    </label>
  )
}

function NumberControl({ label, value, min, max, step = 1, onChange }) {
  return (
    <label className="tool-number-control">
      <span>{label}<b>{value}</b></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  )
}

function Toggle({ label, checked, onChange }) {
  return <label className="tool-toggle"><input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} /><span>{label}</span></label>
}

function Generator({ copy, onCopy }) {
  const [background, setBackground] = useState('ascent')
  const [settings, setSettings] = useState(() => new URLSearchParams(window.location.search).get('theme') === 'veto' ? { ...VETO_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'vyse' ? { ...VYSE_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'deadlock' ? { ...DEADLOCK_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'cypher' ? { ...CYPHER_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'killjoy' ? { ...KILLJOY_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'miks' ? { ...MIKS_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'clove' ? { ...CLOVE_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'gekko' ? { ...GEKKO_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'harbor' ? { ...HARBOR_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'fade' ? { ...FADE_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'tejo' ? { ...TEJO_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'astra' ? { ...ASTRA_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'skye' ? { ...SKYE_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'kayo' ? { ...KAYO_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'sova' ? { ...SOVA_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'breach' ? { ...BREACH_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'waylay' ? { ...WAYLAY_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'iso' ? { ...ISO_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'yoru' ? { ...YORU_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'jett' ? { ...JETT_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'neon' ? { ...NEON_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'reyna' ? { ...REYNA_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'raze' ? { ...RAZE_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'chamber' ? { ...CHAMBER_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'brimstone' ? { ...BRIMSTONE_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'viper' ? { ...VIPER_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'omen' ? { ...OMEN_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'phoenix' ? { ...PHOENIX_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'sage' ? { ...SAGE_GENERATOR_SETTINGS } : new URLSearchParams(window.location.search).get('theme') === 'hush' ? { ...HUSH_GENERATOR_SETTINGS } : {
    colorPreset: '5', customColor: '#ed9bda', outline: true, outlineOpacity: 1, outlineThickness: 1,
    dot: false, dotOpacity: 1, dotSize: 2, inner: true, innerOpacity: 1,
    innerLength: 4, innerThickness: 2, innerOffset: 2, outer: false,
    outerOpacity: 1, outerLength: 2, outerThickness: 2, outerOffset: 10,
    movementError: false, firingError: false,
  })
  const update = (key, value) => setSettings((current) => ({ ...current, [key]: value }))
  const code = useMemo(() => generateCrosshairCode({
    colorPreset: settings.colorPreset, customColor: settings.customColor,
    outline: { enabled: settings.outline, opacity: settings.outlineOpacity, thickness: settings.outlineThickness },
    dot: { enabled: settings.dot, opacity: settings.dotOpacity, size: settings.dotSize },
    inner: { enabled: settings.inner, opacity: settings.innerOpacity, length: settings.innerLength, verticalLength: settings.innerVerticalLength, thickness: settings.innerThickness, offset: settings.innerOffset },
    outer: { enabled: settings.outer, opacity: settings.outerOpacity, length: settings.outerLength, verticalLength: settings.outerVerticalLength, thickness: settings.outerThickness, offset: settings.outerOffset },
    movementError: settings.movementError, firingError: settings.firingError,
  }), [settings])
  const parsed = useMemo(() => parseCrosshairCode(code), [code])
  const item = useMemo(() => asToolItem(code, parsed, copy.preview), [code, copy.preview, parsed])

  return (
    <div className="tool-workspace">
      <section id="generator-preview" tabIndex={-1} className="tool-preview-panel"><Preview item={item} background={background} label={copy.preview} copy={copy} /><MapPicker copy={copy} value={background} onChange={setBackground} /><code>{code}</code><button className="primary-button" type="button" onClick={() => onCopy(item, { interactionSource: 'crosshair_generator' })}>{copy.copy}</button><p>{copy.generatorNote}</p></section>
      <section className="tool-controls" aria-label={copy.settings}>
        <h2>{copy.settings}</h2>
        <label className="tool-field"><span>{copy.color}</span><select value={settings.colorPreset} onChange={(event) => update('colorPreset', event.target.value)}>{crosshairColorPresets.map((option) => <option key={option.preset} value={option.preset}>{copy.colors[option.key] || option.key}</option>)}<option value="8">{copy.colors.custom}</option></select></label>
        {settings.colorPreset === '8' && <label className="tool-field"><span>{copy.colors.custom}</span><input type="color" value={settings.customColor || '#ed9bda'} onChange={event => update('customColor', event.target.value)} /></label>}
        <div className="tool-toggle-row"><Toggle label={copy.outline} checked={settings.outline} onChange={(value) => update('outline', value)} /><Toggle label={copy.centerDot} checked={settings.dot} onChange={(value) => update('dot', value)} /><Toggle label={copy.inner} checked={settings.inner} onChange={(value) => update('inner', value)} /><Toggle label={copy.outer} checked={settings.outer} onChange={(value) => update('outer', value)} /></div>
        {settings.outline && <div className="tool-control-group"><h3>{copy.outline}</h3><NumberControl label={copy.opacity} value={settings.outlineOpacity} min={0} max={1} step={0.1} onChange={(value) => update('outlineOpacity', value)} /><NumberControl label={copy.thickness} value={settings.outlineThickness} min={1} max={6} onChange={(value) => update('outlineThickness', value)} /></div>}
        {settings.dot && <div className="tool-control-group"><h3>{copy.centerDot}</h3><NumberControl label={copy.opacity} value={settings.dotOpacity} min={0} max={1} step={0.1} onChange={(value) => update('dotOpacity', value)} /><NumberControl label={copy.size} value={settings.dotSize} min={1} max={6} onChange={(value) => update('dotSize', value)} /></div>}
        {settings.inner && <div className="tool-control-group"><h3>{copy.inner}</h3><NumberControl label={copy.opacity} value={settings.innerOpacity} min={0} max={1} step={0.1} onChange={(value) => update('innerOpacity', value)} /><NumberControl label={copy.length} value={settings.innerLength} min={0} max={20} onChange={(value) => update('innerLength', value)} />{settings.innerVerticalLength !== undefined && <NumberControl label={copy.verticalLength} value={settings.innerVerticalLength} min={0} max={20} onChange={(value) => update('innerVerticalLength', value)} />}<NumberControl label={copy.thickness} value={settings.innerThickness} min={0} max={10} onChange={(value) => update('innerThickness', value)} /><NumberControl label={copy.offset} value={settings.innerOffset} min={0} max={20} onChange={(value) => update('innerOffset', value)} /></div>}
        {settings.outer && <div className="tool-control-group"><h3>{copy.outer}</h3><NumberControl label={copy.opacity} value={settings.outerOpacity} min={0} max={1} step={0.1} onChange={(value) => update('outerOpacity', value)} /><NumberControl label={copy.length} value={settings.outerLength} min={0} max={20} onChange={(value) => update('outerLength', value)} />{settings.outerVerticalLength !== undefined && <NumberControl label={copy.verticalLength} value={settings.outerVerticalLength} min={0} max={20} onChange={(value) => update('outerVerticalLength', value)} />}<NumberControl label={copy.thickness} value={settings.outerThickness} min={0} max={10} onChange={(value) => update('outerThickness', value)} /><NumberControl label={copy.offset} value={settings.outerOffset} min={0} max={20} onChange={(value) => update('outerOffset', value)} /></div>}
        <div className="tool-toggle-row"><Toggle label={copy.movement} checked={settings.movementError} onChange={(value) => update('movementError', value)} /><Toggle label={copy.firing} checked={settings.firingError} onChange={(value) => update('firingError', value)} /></div>
        <a className="generator-preview-jump" href="#generator-preview">{copy.preview} ↑</a>
      </section>
    </div>
  )
}

function CodeTool({ locale, copy, content, mode, crosshairs, onCopy }) {
  const help = decoderHelp(locale)
  const example = mode === 'decoder' ? crosshairs.find((item) => item.id === decoderExampleId) : null
  const [input, setInput] = useState(example?.code || crosshairs[0]?.code || '')
  const inputRef = useRef(null)
  useEffect(() => {
    // A mobile keyboard can resize only the visual viewport after focus.
    const viewport = window.visualViewport
    const target = viewport || window
    const revealCode = () => {
      const field = inputRef.current
      if (!field || document.activeElement !== field || window.innerWidth > 720 || (viewport && viewport.scale !== 1)) return
      const bottom = viewport ? viewport.height + viewport.offsetTop : window.innerHeight
      if (field.getBoundingClientRect().bottom > bottom - 12) {
        field.scrollIntoView({ block: 'start', behavior: 'instant' })
      }
    }
    target.addEventListener('resize', revealCode)
    return () => target.removeEventListener('resize', revealCode)
  }, [])
  const [background, setBackground] = useState('ascent')
  const parsed = useMemo(() => {
    if (!input.trim()) return { value: null, error: null }
    try {
      return { value: parseCrosshairCode(input, { requireProfileStructure: true }), error: null }
    } catch (error) {
      return { value: null, error: decoderError(locale, error) }
    }
  }, [locale, input])
  const item = parsed.value ? asToolItem(parsed.value.code, parsed.value, copy.preview) : null
  const isExample = Boolean(example && parsed.value?.code === example.code)

  return (
    <div className="tool-workspace is-code-tool">
      <section className="tool-controls">
        <label className="tool-field">
          <span>{isExample ? content.exampleTitle : copy.code}</span>
          <textarea ref={inputRef} onFocus={(event) => { if (isExample) event.currentTarget.select() }}
            aria-invalid={Boolean(parsed.error)} aria-describedby="tool-code-help tool-code-status"
            spellCheck={false} autoCapitalize="none" value={input} onChange={(event) => setInput(event.target.value)}
            placeholder={copy.paste} rows="4" />
        </label>
        <p id="tool-code-help">{example ? help.tip : copy.codeHelp}</p>
        <div role="status" id="tool-code-status" className={`tool-validation ${parsed.error ? 'is-error' : parsed.value?.approximate ? 'is-warning' : parsed.value ? 'is-valid' : ''}`}>
          {parsed.error || (parsed.value?.approximate ? help.approximate : parsed.value ? copy.valid : copy.paste)}
        </div>
        <button className="primary-button" disabled={!parsed.value} type="button" onClick={() => parsed.value && onCopy(item, { interactionSource: `crosshair_${mode}` })}>{copy.copy}</button>
        <div className="decoder-actions">
          {example && !isExample && <button className="secondary-button" type="button" onClick={() => {
            setInput(example.code)
            inputRef.current.focus()
          }}>{content.loadExample}</button>}
          {(example || parsed.error) && <a href={routePath(locale, { type: 'article', articleKey: 'notWorking' })}>{help.guide} →</a>}
        </div>
      </section>
      <section className="tool-preview-panel"><Preview item={item} background={background} label={copy.preview} copy={copy} /><MapPicker copy={copy} value={background} onChange={setBackground} /></section>
      {mode === 'decoder' && parsed.value && <section className="decoder-results">
        <h2>{copy.decoded}</h2>
        <dl className="decoded-grid">{decodedSettingRows(parsed.value, locale).map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}</dl>
      </section>}
    </div>
  )
}

function Comparison({ locale, copy, crosshairs, onCopy }) {
  const [state, setState] = useState(() => readComparison(crosshairs, window.location.hash))
  const { left, right, background, size, colorKey } = state
  const update = patch => {
    const next = { ...state, ...patch }
    const params = comparisonParams([next.left, next.right], next.size, next.background, next.colorKey)
    window.history.replaceState(window.history.state, '', '#' + params)
    setState(next)
  }
  const setLeftId = id => update({ left: crosshairs.find(item => item.id === id), colorKey: undefined })
  const setRightId = id => update({ right: crosshairs.find(item => item.id === id) })
  return (
    <div className="comparison-tool">
      <MapPicker copy={copy} value={background} onChange={value => update({ background: value })} />
      <p>{copy.comparisonNote}</p>
      <div className="comparison-grid">
        {[[copy.left, left, setLeftId], [copy.right, right, setRightId]].map(([label, item, setter]) => {
          const other = item === left ? right : left
          const name = item === left && colorKey ? item.shortName + ' · ' + copy.colors[colorKey] : item.name
          return (
            <section key={label}>
              <label className="tool-field">
                <span>{label}</span>
                <select value={item.id} onChange={event => setter(event.target.value)}>
                  {crosshairs.map(crosshair => (
                    <option key={crosshair.id} value={crosshair.id} disabled={crosshair.id === other.id}>
                      {crosshair.shortName}
                    </option>
                  ))}
                </select>
              </label>
              <Preview item={item} background={background} label={`${label}: ${name}`} copy={copy} />
              <div className="comparison-actions">
                <strong>{name}</strong>
                <button type="button" className="primary-button"
                  onClick={() => onCopy(item, { interactionSource: 'crosshair_comparison' })}>{copy.copy}</button>
              </div>
            </section>
          )
        })}
      </div>
      <FootprintComparison locale={locale} pair={[left, right]} initialSize={size} onSizeChange={value => update({ size: value })} />
    </div>
  )
}

export default function CrosshairToolsPage({ locale, toolKey, crosshairs, onCopy }) {
  const content = seoToolCopy(locale, toolKey)
  const copy = uiCopy[locale] || uiCopy.en
  return (
    <article className="crosshair-tool-page">
      <SeoBreadcrumbs locale={locale} current={content.title} />
      <header><h1>{content.title}</h1><p>{content.intro}</p></header>
      {toolKey === 'generator' && <Generator copy={copy} onCopy={onCopy} />}
      {(toolKey === 'decoder' || toolKey === 'preview') && <CodeTool key={toolKey} locale={locale} copy={copy} content={content} mode={toolKey} crosshairs={crosshairs} onCopy={onCopy} />}
      {toolKey === 'comparison' && <Comparison locale={locale} copy={copy} crosshairs={crosshairs} onCopy={onCopy} />}
      <section className="tool-learning-content" aria-labelledby="tool-guide-title">
        <div className="tool-learning-intro">
          <h2 id="tool-guide-title">{content.guideTitle}</h2>
          <p>{content.guideIntro}</p>
        </div>
        <div className="tool-learning-grid">
          {content.tips.map((tip, index) => (
            <article key={tip.title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{tip.title}</h3><p>{tip.body}</p></article>
          ))}
        </div>
        <div className="tool-learning-faq">
          <h2>{copy.faq}</h2>
          {content.faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </section>
      {toolKey === 'generator' && (
        <nav className="guide-related" aria-label={content.guideTitle}>
          <a href={routePath(locale, { type: 'catalog' })}>{reviewCopy(locale).toolLinks[0]}</a>
          <a href={routePath(locale, { type: 'guide' })}>{reviewCopy(locale).toolLinks[1]}</a>
          <a href={routePath(locale, { type: 'article', articleKey: 'settings' })}>{reviewCopy(locale).toolLinks[2]}</a>
        </nav>
      )}
      <aside className="tool-finder-link"><span>{copy.finder}</span><a href={routePath(locale, { type: 'finder' })}>{copy.finderAction}</a></aside>
    </article>
  )
}
