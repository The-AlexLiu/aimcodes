import { collectionShortlist, shapeShortlist } from './collectionShortlists.js'

const dotIds = ['demon1', 'tap-dot-apex', 'small-dot-thick']
const copy = {
  'zh-CN': {
    title: '纯圆点和微型十字，先试哪一个？',
    picks: [['白色纯圆点', 'Demon1 配置的中心点尺寸为 2，带轮廓，内线和外线均关闭。'], ['白色微型十字', '点射小点 尖峰的中心点尺寸为 1，内线长度和粗细均为 1。它不只是一个像素点。'], ['更粗的白色中心', '粗白点使用尺寸为 2 的中心点和粗细为 4 的内线。小点看不清时可以试这一款。']],
    faq: [['白色纯圆点怎么调？', '选择白色，打开中心点，关闭内线和外线。上方 Demon1 配置可以直接试；亮处和暗处都要确认轮廓是否清楚。'], ['叫小圆点的准星都只有一个像素吗？', '不一定，有些还包含短内线。点射小点 尖峰包含尺寸为 1 的中心点和短线；Demon1 配置则关闭了两组线条。']],
  },
  es: { title: '¿Punto puro o cruz diminuta?', picks: [['Punto blanco', 'Demon1 usa un punto de tamaño 2, contorno y ninguna línea interior ni exterior.'], ['Cruz blanca diminuta', 'Tap Dot Apex combina un punto de tamaño 1 con líneas interiores de longitud 1 y grosor 1. No es un único píxel.'], ['Centro blanco más grueso', 'Pixel combina un punto de tamaño 2 con líneas de grosor 4. Pruébalo si pierdes los puntos finos.']], faq: [['¿Cómo hago un punto blanco puro?', 'Selecciona blanco, activa el punto central y desactiva ambas capas de líneas. Prueba el perfil Demon1 en fondos claros y oscuros.'], ['¿Toda mira diminuta es de un píxel?', 'No. Tap Dot Apex incluye un punto de tamaño 1 y líneas cortas; el perfil Demon1 desactiva las dos capas de líneas.']] },
  'pt-BR': { title: 'Ponto puro ou cruz minúscula?', picks: [['Ponto branco', 'Demon1 usa ponto de tamanho 2, contorno e nenhuma linha interna ou externa.'], ['Cruz branca minúscula', 'Tap Dot Apex combina ponto de tamanho 1 com linhas internas de comprimento 1 e espessura 1. Não é um único pixel.'], ['Centro branco mais grosso', 'Pixel combina ponto de tamanho 2 com linhas de espessura 4. Experimente quando perder os pontos finos.']], faq: [['Como faço um ponto branco puro?', 'Escolha branco, ative o ponto central e desligue as duas camadas de linhas. Teste o perfil Demon1 em fundos claros e escuros.'], ['Toda mira minúscula tem só um pixel?', 'Não. Tap Dot Apex inclui ponto de tamanho 1 e linhas curtas; o perfil Demon1 desliga as duas camadas de linhas.']] },
  ja: { title: '純粋なドットと小さな十字を比較', picks: [['白いドット', 'Demon1はサイズ2のドットと輪郭を使い、インナーラインとアウターラインを無効にしています。'], ['白い小型十字', 'Tap Dot Apexはサイズ1のドットに、長さ1・太さ1のインナーラインを組み合わせています。1ピクセルだけの点ではありません。'], ['太めの白い中心', 'Pixelはサイズ2のドットと太さ4のインナーラインを組み合わせています。細い点を見失うときに試してください。']], faq: [['白いドットだけにするには？', '白を選び、センタードットを有効にして両方のラインを無効にします。上のDemon1を明暗両方の背景で試せます。'], ['小さいドットは必ず1ピクセル？', 'いいえ。Tap Dot Apexにはサイズ1のドットと短い線があります。Demon1は両方のラインを無効にしています。']] },
}
const dotGroups = {
  en: {
    title: 'Pure dot codes', crosses: 'Tiny crosses when a dot is hard to see', guide: 'Make your own dot',
    intro: 'These dots have both line layers off. Choose white for a dark outline or cyan for a smaller point with no outline.',
    cyan: 'Small cyan dot', outlined: 'Size 2 with outline', plain: 'Size 1 without outline',
  },
  es: {
    title: 'Códigos de punto puro', crosses: 'Cruces pequeñas si pierdes el punto', guide: 'Cómo crear una mira de punto',
    intro: 'Ambas miras tienen las líneas interiores y exteriores desactivadas. Elige el punto blanco con contorno o el cian, más pequeño y sin contorno.',
    cyan: 'Punto cian', outlined: 'Tamaño 2 con contorno', plain: 'Tamaño 1 sin contorno',
  },
  'pt-BR': {
    title: 'Códigos de mira ponto', crosses: 'Cruzes pequenas se o ponto sumir', guide: 'Como fazer uma mira de ponto',
    intro: 'As duas miras estão com as linhas internas e externas desligadas. Escolha o ponto branco com contorno ou o pontinho ciano sem contorno.',
    cyan: 'Ponto ciano', outlined: 'Tamanho 2 com contorno', plain: 'Tamanho 1 sem contorno',
  },
  'zh-CN': {
    title: '纯圆点准星代码', crosses: '看不清圆点？试试微型十字', guide: '自己调一个圆点准星',
    intro: '这两款都关闭了内线和外线。白点有黑色轮廓，青色小圆点更小，不带轮廓。点开预览可以在地图上试色。',
    cyan: '青色小圆点', outlined: '尺寸 2，带轮廓', plain: '尺寸 1，无轮廓',
  },
  ja: {
    title: 'ドットだけのコード', crosses: '点を見失うときの小型十字', guide: 'ドットの作り方と設定を見る',
    intro: 'どちらもインナーラインとアウターラインはオフ。輪郭付きの白い点と、輪郭なしの小さなシアンの点を見比べてコピーできます。',
    cyan: 'シアンのドット', outlined: 'サイズ2・輪郭あり', plain: 'サイズ1・輪郭なし',
  },
}
const navigation = {
  dot: ['dot', 'small', 'plus', 'circle'],
  small: ['small', 'dot', 'plus', 'oneTap'],
  cute: ['cute', 'animals', 'funny', 'pink'],
  funny: ['funny', 'cute', 'animals', 'small'],
}
const bunnyCatAndHeart = [
  { id: 'bunny-white', label: 'White bunny', reason: 'Broad white ears' },
  { id: 'cat-pink', label: 'Pink cat', reason: 'Center dot on' },
  { id: 'heart-pink', label: 'Pink heart', reason: 'Smaller than the cat' },
]

const japaneseFunnyPicks = [
  { id: 'pixel-owl', label: 'ピクセルフクロウ', reason: '黄色の羽と中央のドット' },
  { id: 'ufo-beam', label: 'UFOビーム', reason: '横に広いシアンの光線' },
]

export function canQuickCopy(key) {
  return key === 'dot'
}

export function completeCollectionSelection(locale, key, base) {
  const content = shapeShortlist(locale, key, collectionShortlist(locale, key, base))
  const nav = navigation[key]
  const localized = key === 'dot' ? copy[locale] : null
  const selected = { ...content, ...(nav ? { introCollectionKeys: nav } : {}), ...(localized ? {
    quickPicksTitle: localized.title,
    quickPicks: localized.picks.map(([label, reason], index) => ({ id: dotIds[index], label, reason })),
    faq: [...content.faq, ...localized.faq],
  } : {}) }
  if (locale === 'en' && key === 'cute') {
    const title = 'Bunny, cat and heart codes'
    return { ...selected,
      intro: 'Pick a bunny, cat or heart and copy its code. Open a shape to see how much of the target it covers on a map.',
      metaTitle: 'Cute VALORANT Crosshair Codes: Bunny, Cat & Heart | AimCodes',
      quickPicksTitle: title,
      metaDescription: 'Compare the white bunny, pink cat and pink heart at 1× and 4×. Copy a cute VALORANT crosshair code here or open a preview to change its color on a map.',
      quickPicks: bunnyCatAndHeart,
      quickPickGroups: [{ title, picks: bunnyCatAndHeart, layout: 'cards' }],
    }
  }
  if (locale === 'ja' && key === 'funny') {
    const title = 'そのままコピーできるネタクロスヘア'
    return { ...selected,
      title: 'VALORANTのネタクロスヘアコード',
      intro: 'ピクセルフクロウとUFOビームを実寸と4倍で見比べて、気に入ったコードをコピー。下の一覧ではほかの形も試せます。',
      metaTitle: 'VALORANT ネタクロスヘアコード一覧｜フクロウ・UFOなど | AimCodes',
      metaDescription: 'VALORANTで使えるネタクロスヘアを実寸で比較。ピクセルフクロウやUFOビームのコードをその場でコピーし、マップ上の見え方も試せます。',
      quickPicksTitle: title,
      quickPicks: japaneseFunnyPicks,
      quickPickGroups: [{ title, picks: japaneseFunnyPicks, layout: 'cards' }],
    }
  }
  if (key !== 'dot') {
    if (!selected.quickPicks?.length) return selected
    return { ...selected, quickPickGroups: [{ title: selected.quickPicksTitle, picks: selected.quickPicks, layout: 'cards' }] }
  }
  const labels = dotGroups[locale] || dotGroups.en
  const [white, ...crosses] = selected.quickPicks
  const dots = [
    { ...white, reason: `${labels.outlined}\n#FFFFFF` },
    { id: 'needle-cyan', label: labels.cyan, reason: `${labels.plain}\n#00FFFF` },
  ]
  return { ...selected,
    intro: labels.intro,
    ...(locale === 'en' ? {
      metaTitle: 'VALORANT Dot Crosshair Codes: White & Cyan Dots | AimCodes',
      metaDescription: 'Copy a white size-2 dot with an outline or a cyan size-1 dot without one. Preview both VALORANT dot crosshair codes and open their exact settings.',
    } : {}),
    quickPicks: [...dots, ...crosses],
    quickPickGroups: [{ title: labels.title, picks: dots, layout: 'cards', guide: labels.guide }, { title: labels.crosses, picks: crosses }],
  }
}
