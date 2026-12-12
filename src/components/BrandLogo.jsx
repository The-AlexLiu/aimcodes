export function BrandMark({ compact = false }) {
  return (
    <img
      className={`brand-mark ${compact ? 'is-compact' : ''}`}
      src="/favicon-v2.png"
      width="38"
      height="38"
      alt=""
      aria-hidden="true"
      draggable="false"
    />
  )
}

export function BrandWordmark() {
  return (
    <strong className="brand-wordmark">
      <span>Aim</span><span className="brand-wordmark-accent">Codes</span>
    </strong>
  )
}
