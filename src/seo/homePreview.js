export const HOME_PREVIEW = Object.freeze({
  crosshairId: 'tenz',
  path: '/images/home/tenz-crosshair-preview.webp',
  width: 1200,
  height: 900,
})

const imageAlt = {
  en: 'Close-up of the cyan TenZ VALORANT crosshair on Ascent',
  es: 'Vista ampliada de la mira cian de TenZ en Ascent, VALORANT',
  'pt-BR': 'Mira ciano do TenZ ampliada em Ascent, no VALORANT',
  'zh-CN': '无畏契约亚海悬城地图中的 TenZ 青色准星近景',
  ja: 'VALORANTのアセントでシアンのTenZクロスヘアを拡大表示',
}

export function homePreviewAlt(locale) {
  return imageAlt[locale] || imageAlt.en
}
