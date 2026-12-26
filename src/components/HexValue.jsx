import { useEffect, useRef, useState } from 'react'
import { copyText } from '../utils/share.js'

export default function HexValue({ color, input, t }) {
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
