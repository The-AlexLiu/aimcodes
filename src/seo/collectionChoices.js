import { profileGeometry } from '../utils/profileGeometry.js'

// Classify the rendered code, not a slug or a historical player nickname.
// In particular, aspas-dot is a closed cross without a center dot.
function byMotif(item) {
  switch (item.designFamily) {
    case 'funny-wide':
    case 'funny-tall': return 1
    case 'funny-core':
    case 'funny-symbol': return 2
    case 'funny-arcade':
    case 'funny-space': return 3
    case 'funny-glitch':
    case 'funny-party': return 4
    case 'funny-frame':
    case 'burstRing':
    case 'guardFrame': return 5
    default: return 0
  }
}

const groupIndex = {
  dot: ({ settings: { dot, inner, outer } }) => !dot.enabled ? -1 : outer.enabled ? 2 : inner.enabled ? 1 : 0,
  oneTap: ({ settings: { dot, inner } }) => dot.enabled ? 1 : inner.offset === 0 ? 2 : 0,
  sheriff: ({ center }) => center === 0 ? 0 : center < 16 ? 1 : 2,
  centerDot: ({ settings: { dot } }) => dot.size - 1,
  small: ({ width, height }) => Math.max(width, height) <= 6 ? 0 : Math.max(width, height) <= 10 ? 1 : 2,
  headshot: ({ settings: { dot, inner } }) => dot.enabled ? 2
    : inner.horizontalLength > inner.verticalLength ? 0 : inner.verticalLength > inner.horizontalLength ? 1 : 2,
  funny: (_, item) => byMotif(item),
}

export const groupedCollections = Object.freeze(Object.keys(groupIndex))

// Each row has a task, then the group names in the same order as groupIndex.
const choices = {
  en: {
    all: 'All',
    dot: ['For a single point, turn both line layers off. If you lose it on a bright wall, keep the dot and try short inner lines or a separate outer guide.',
      'Dot only', 'Dot and inner lines', 'Dot and outer lines'],
    oneTap: ['Stop at the same corner before each shot. Try an open cross if the target disappears, a dot if you need a center mark, or a closed cross if you lose the mark between taps.',
      'Aim through a gap', 'Place a dot', 'Join the arms'],
    sheriff: ['Hold a distant angle, then look away and find your aim again. These groups count the pixels each preview touches in a 6×6 square at 1×. The square is a reference, not a hitbox.',
      'Clear center · 0', 'Light mark · 1–15', 'Bold mark · 16–36'],
    centerDot: ['Compare the Center Dot Thickness setting first. Two sights with the same value can look different when an outline or short lines touch the dot.',
      'Thickness 1', 'Thickness 2', 'Thickness 3'],
    small: ['Sort by the longer edge of the 1× preview, including outlines. A thin cross with a wide gap can take more space than a solid dot.',
      'Up to 6 px', '7–10 px', '11 px or more'],
    headshot: ['Trace a doorway at head height. Try horizontal arms to hold that level, vertical arms to line up the edge, or a compact center when side marks get in the way.',
      'Longer horizontal arms', 'Longer vertical arms', 'Even arms or a dot'],
    funny: ['Choose a theme, then check the shape on a map at 1×. For a clip, make sure the outline still reads at normal size.',
      'Pets and characters', 'Wide and tall', 'Symbols', 'Arcade and space', 'Glitches and party', 'Frames and rings'],
    moreDots: 'Browse all dots and line combinations',
  },
  es: {
    all: 'Todas',
    dot: ['Para ver solo un punto, desactiva ambas capas de líneas. Si lo pierdes en una pared clara, añade líneas interiores cortas o guías exteriores.',
      'Solo punto', 'Punto y líneas interiores', 'Punto y líneas exteriores'],
    oneTap: ['Detente en la misma esquina antes de cada disparo. Prueba un hueco si tapas el objetivo, un punto para marcar el centro o una cruz cerrada si pierdes la referencia entre tiros.',
      'Apuntar por el hueco', 'Marcar con un punto', 'Unir los brazos'],
    sheriff: ['Apunta a lo lejos, aparta la vista y vuelve a alinear la mira. Contamos los píxeles que toca en un cuadrado de 6×6 a 1×. El cuadrado solo sirve de referencia.',
      'Centro libre · 0', 'Marca ligera · 1–15', 'Marca gruesa · 16–36'],
    centerDot: ['Compara primero el grosor del punto central. El contorno y las líneas que lo tocan pueden hacer que dos puntos del mismo tamaño se vean distintos.',
      'Grosor 1', 'Grosor 2', 'Grosor 3'],
    small: ['Se usa el lado más largo de la vista a 1×, incluido el contorno. Una cruz fina y abierta puede ocupar más espacio que un punto sólido.',
      'Hasta 6 px', '7–10 px', '11 px o más'],
    headshot: ['Recorre una puerta a la altura de la cabeza. Usa los brazos horizontales para mantener la altura, los verticales para seguir el marco o un centro compacto si te estorban los lados.',
      'Brazos horizontales largos', 'Brazos verticales largos', 'Brazos iguales o punto'],
    funny: ['Elige un tema y comprueba la forma en un mapa a 1×. Si vas a grabar un clip, fíjate en si se reconoce a tamaño normal.',
      'Mascotas y personajes', 'Anchas y altas', 'Símbolos', 'Arcade y espacio', 'Glitches y fiesta', 'Marcos y anillos'],
    moreDots: 'Ver todos los puntos y sus combinaciones con líneas',
  },
  'pt-BR': {
    all: 'Todas',
    dot: ['Quer só um ponto? Desligue as linhas internas e externas. Se o ponto sumir numa parede clara, experimente linhas curtas perto dele ou marcas mais afastadas.',
      'Só o ponto', 'Ponto com linhas internas', 'Ponto com linhas externas'],
    oneTap: ['Pare no mesmo canto antes de cada tiro. Se a mira cobrir o alvo, teste a abertura. Use o ponto para marcar o centro ou a cruz fechada se perder a referência entre os tiros.',
      'Mirar pela abertura', 'Marcar com um ponto', 'Juntar as linhas'],
    sheriff: ['Segure um ângulo longo, desvie o olhar e volte a mirar. Contamos os pixels que a mira toca num quadrado de 6×6 em 1×. O quadrado serve só de referência.',
      'Centro livre · 0', 'Marca leve · 1–15', 'Marca forte · 16–36'],
    centerDot: ['Compare a espessura do ponto central. Mesmo com o mesmo valor, o ponto pode parecer maior quando o contorno ou as linhas encostam nele.',
      'Espessura 1', 'Espessura 2', 'Espessura 3'],
    small: ['A medida usa o maior lado da prévia em 1×, incluindo o contorno. Uma cruz fina e aberta pode ocupar mais espaço que um ponto cheio.',
      'Até 6 px', '7–10 px', '11 px ou mais'],
    headshot: ['Passe a mira por uma porta na altura da cabeça. As linhas horizontais ajudam a manter a altura e as verticais acompanham o batente. Se as laterais atrapalharem, teste um centro compacto.',
      'Mais larga', 'Mais alta', 'Linhas iguais ou ponto'],
    funny: ['Escolha um tema e confira o desenho no mapa em 1×. Para gravar um clipe, veja se dá para reconhecer a forma sem ampliar.',
      'Bichos e personagens', 'Largas e altas', 'Símbolos', 'Fliperama e espaço', 'Glitch e festa', 'Molduras e anéis'],
    moreDots: 'Ver todas as miras de ponto com e sem linhas',
  },
  'zh-CN': {
    all: '全部',
    dot: ['只想留一个点，就把内外线都关掉。在亮墙上容易看丢时，可以加几根短内线，或试试离中心更远的外线。',
      '纯圆点', '圆点加内线', '圆点加外线'],
    oneTap: ['在同一个拐角急停后再开枪。目标被遮住就试试空心十字，想标出落点就选圆点，两枪之间容易看丢准星可以换实心十字。',
      '从中间看目标', '用点标记中心', '十字连到中心'],
    sheriff: ['用警长架住远点，移开视线再找回准星。下列数字是原尺寸预览中准星占用中心 6×6 方格的像素数，只用于比较遮挡，不代表游戏判定范围。',
      '中心留空 · 0', '少量遮挡 · 1–15', '明显标记 · 16–36'],
    centerDot: ['先对比中心点粗细。即使数值相同，贴着圆点的轮廓和短线也会让它看起来更大。',
      '粗细 1', '粗细 2', '粗细 3'],
    small: ['按原尺寸预览中较长的一边分组，包含轮廓。细十字的间距一大，占的地方也可能比实心点更多。',
      '最多 6 像素', '7–10 像素', '至少 11 像素'],
    headshot: ['沿着门框练习预瞄头线。横线长方便对齐高度，竖线长方便贴着门边架枪，两侧挡视野就试试等长十字或小点。',
      '横线更长', '竖线更长', '等长十字或圆点'],
    funny: ['挑个主题，放到地图上按原尺寸看一眼。想用来录集锦，先确认不放大也能看清图案。',
      '萌宠与角色', '横长与竖长', '符号', '街机与太空', '故障与派对', '方框与圆环'],
    moreDots: '查看全部圆点和带辅助线的款式',
  },
  ja: {
    all: 'すべて',
    dot: ['点だけにするならインナーとアウターを両方オフ。明るい壁で見失うなら、短いインナーラインか、少し離れたアウターラインを足してみましょう。',
      'ドットのみ', 'ドット＋インナー', 'ドット＋アウター'],
    oneTap: ['同じ角で止まってから一発ずつ撃ちます。敵が隠れるなら中心を開け、狙う位置を示すならドットを。次の一発で見失うなら隙間のない十字を試しましょう。',
      '隙間から狙う', 'ドットを合わせる', '十字をつなげる'],
    sheriff: ['シェリフで遠くを狙い、一度視線を外してから狙い直します。数値は等倍で中央の6×6マスにかかるピクセル数です。ゲーム内の当たり判定とは異なります。',
      '中央が空く · 0', '小さな目印 · 1–15', '太い目印 · 16–36'],
    centerDot: ['まずセンタードットの厚さで比較。同じ数値でも輪郭や短い線が接していると大きく見えます。',
      '厚さ 1', '厚さ 2', '厚さ 3'],
    small: ['輪郭を含めた等倍プレビューの長辺で分けています。細い十字でも隙間を広げると、点より場所を取ることがあります。',
      '6 px 以下', '7～10 px', '11 px 以上'],
    headshot: ['頭の高さでドアの前をなぞります。高さを保つなら横長、ドアの縁に沿わせるなら縦長、左右の線が邪魔なら等辺の十字かドットを試してください。',
      '横長', '縦長', '等辺の十字・ドット'],
    funny: ['テーマを選んでマップ上で等倍表示に。クリップに使うなら、拡大しなくても形が伝わるか確認しましょう。',
      '動物・キャラクター', '横長・縦長', '記号', 'ゲーム・宇宙', 'グリッチ・パーティー', 'フレーム・リング'],
    moreDots: '補助線付きも含めてドットをすべて見る',
  },
}

export function collectionChoices(locale, key, items) {
  if (!groupedCollections.includes(key)) return null
  const copy = choices[locale]
  const [hint, ...labels] = copy[key]
  const groups = labels.map(label => ({ label, items: [] }))
  const other = []
  for (const item of items) {
    const group = groups[groupIndex[key](key === 'funny' ? null : profileGeometry(item), item)]
    if (group) group.items.push(item)
    else other.push(item)
  }
  const moreDots = key === 'oneTap' || key === 'sheriff' ? copy.moreDots : null
  return { all: copy.all, hint, groups: groups.filter(group => group.items.length), other, moreDots }
}
