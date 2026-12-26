import { getCatalogCrosshair } from '../data/catalogManifest.js'
import { profileGeometry } from '../utils/profileGeometry.js'

// These are comparisons between existing profiles. The three Small examples
// have identical outer bounds at 1×, but occupy very different amounts of space.
const small = {
  en: {
    intro: 'All three fit the same 6×6 box at 1×. The white cross leaves the most space. Try the cyan outline or the thicker white center if you lose it against the sky.',
    title: 'Same size, different coverage',
    labels: ['White cross', 'Outlined cyan cross', 'Thick white center'],
    coverage: count => `${count} of 36 pixels touched`,
    dots: 'Want a dot with no lines? Compare pure dots',
  },
  es: {
    intro: 'Las tres ocupan un cuadro de 6×6 a 1×. La cruz blanca deja más espacio libre. Si la pierdes en el cielo, prueba la cruz cian con contorno o el centro blanco grueso.',
    title: 'Mismo tamaño, distinta cobertura',
    labels: ['Cruz blanca', 'Cruz cian con contorno', 'Centro blanco grueso'],
    coverage: count => `${count} de 36 píxeles marcados`,
    dots: '¿Buscas un punto sin líneas? Compara miras de punto',
  },
  'pt-BR': {
    intro: 'As três cabem num quadrado de 6×6 em 1×. A cruz branca deixa mais espaço livre. Se ela sumir contra o céu, teste a cruz ciano com contorno ou o centro branco grosso.',
    title: 'Mesmo tamanho, coberturas diferentes',
    labels: ['Cruz branca', 'Cruz ciano com contorno', 'Centro branco grosso'],
    coverage: count => `${count} de 36 pixels marcados`,
    dots: 'Quer só o ponto, sem linhas? Compare as miras de ponto',
  },
  'zh-CN': {
    intro: '这三款在 1 倍预览里都是 6×6 像素。白色细十字留白最多。在天空前看不清它，可以试试带轮廓的青色十字或加粗的白色中心。',
    title: '尺寸一样，挡住的地方有多少？',
    labels: ['白色细十字', '青色描边十字', '加粗白色中心'],
    coverage: count => `36 格里占 ${count} 格`,
    dots: '只想要一个点？对比没有线条的纯圆点',
  },
  ja: {
    intro: '3つとも等倍で6×6ピクセルに収まります。最も余白が広いのは白い十字。空に溶け込むなら、輪郭付きのシアンの十字か、中央が太い白い照準を試してみてください。',
    title: '同じ大きさで余白を比較',
    labels: ['細い白い十字', '輪郭付きのシアンの十字', '中央が太い白い照準'],
    coverage: count => `36マス中${count}マスを使用`,
    dots: 'ラインなしのドットを見比べる',
  },
}

const oneTap = {
  en: {
    intro: 'Line up a single shot, look away, then find the center again at 1×. If the dot hides your target, try the open gap. If you lose the dot, try the solid cross.',
    title: 'Three static one-tap codes',
    labels: ['White dot · size 2', 'Open gap · offset 4', 'Cyan cross · offset 0'],
    drill: ['Save two codes in separate profiles. In the Range, stop at the same angle before each tap.', 'Check how much of the target you can see. Then move sideways, stop and see which center you can find again faster.'],
    question: 'Why does the sight stay still while I move?',
    answer: 'These three codes turn off movement and firing error. A fixed sight gives you a steady reference even while your shots can still spread.',
  },
  es: {
    intro: 'Apunta para un solo disparo, aparta la vista y vuelve al centro a 1×. Si el punto tapa el objetivo, prueba la cruz abierta. Si lo pierdes, prueba la cerrada.',
    title: 'Tres códigos de mira fija',
    labels: ['Punto blanco · tamaño 2', 'Cruz abierta · separación 4', 'Cruz cian · separación 0'],
    drill: ['Guarda dos códigos en perfiles distintos. En el campo de tiro, detente en el mismo ángulo antes de cada disparo.', 'Comprueba cuánto ves del objetivo. Luego da un paso lateral, detente y fíjate en qué centro encuentras antes.'],
    question: '¿Por qué la mira se queda fija al moverme?',
    answer: 'Estos tres códigos desactivan los indicadores de error de movimiento y disparo. La mira se queda fija aunque tus disparos puedan dispersarse.',
  },
  'pt-BR': {
    intro: 'Alinhe um tiro, desvie o olhar e volte ao centro em 1×. Se o ponto cobrir o alvo, teste a cruz aberta. Se o ponto sumir, experimente a cruz fechada.',
    title: 'Três códigos de mira fixa',
    labels: ['Ponto branco · tamanho 2', 'Cruz aberta · distância 4', 'Cruz ciano · distância 0'],
    drill: ['Guarde dois códigos em perfis separados. No estande de tiro, pare no mesmo ângulo antes de cada disparo.', 'Veja quanto do alvo fica visível. Depois dê um passo para o lado, pare e veja qual centro você encontra primeiro.'],
    question: 'Por que a mira fica parada quando me movo?',
    answer: 'Os três códigos desativam os indicadores de erro de movimento e de disparo. A mira fica estável mesmo quando os tiros ainda podem se dispersar.',
  },
  'zh-CN': {
    intro: '看 1 倍预览，瞄好第一枪后移开视线，再找回中心。白点挡住目标就试留空十字，容易看丢白点就试闭合十字。',
    title: '三款静态单点准星',
    labels: ['白色圆点 · 粗细 2', '留空十字 · 间距 4', '青色十字 · 间距 0'],
    drill: ['把两份代码存到不同配置。进靶场，每次都在同一个角度停稳后点射。', '先看目标被遮住多少。再横移一步停下，看看用哪款准星更容易找回中心。'],
    question: '为什么移动时准星也不变？',
    answer: '这三款都关闭了移动误差和射击误差提示。准星会保持静止，子弹仍可能散开。',
  },
  ja: {
    intro: '等倍で初弾を合わせ、一度目をそらしてから中心を探します。ドットで敵が隠れたら隙間のある十字、点を見失ったら中心がつながった十字を試しましょう。',
    title: 'ワンタップ用の固定コード3つ',
    labels: ['白いドット・厚さ2', '隙間のある十字・オフセット4', 'シアンの十字・オフセット0'],
    drill: ['2つのコードを別々のプロファイルに保存します。射撃場で同じ位置に立ち止まり、1発ずつ撃ちます。', 'まず標的がどれくらい隠れるかを確認します。次に横に一歩動いて止まり、どちらの中心を早く見つけられるか試しましょう。'],
    question: '移動しても照準が動かないのはなぜ？',
    answer: 'この3つは移動エラーと射撃エラーの表示をオフにしています。照準が固定されたままでも、弾がばらつくことはあります。',
  },
}

export function collectionShortlist(locale, key, content) {
  if (key === 'small') {
    const copy = small[locale]
    const samples = ['micro-gap-bolt', 'micro-gap-apex', 'small-dot-thick']
    return {
      ...content,
      intro: copy.intro,
      quickPicksTitle: copy.title,
      dotLink: copy.dots,
      quickPicks: samples.map((id, i) => ({
        id,
        label: copy.labels[i],
        reason: copy.coverage(profileGeometry(getCatalogCrosshair(id)).center),
      })),
    }
  }
  if (key === 'oneTap') {
    const copy = oneTap[locale]
    const samples = [['demon1', 'Demon1'], ['forsaken', 'f0rsakeN'], ['aspas-dot', 'aspas']]
    const faq = locale === 'en' ? content.faq : content.faq.slice(1)
    return {
      ...content,
      intro: copy.intro,
      quickPicksTitle: copy.title,
      quickPicks: samples.map(([id, label], i) => ({ id, label, reason: copy.labels[i] })),
      body: copy.drill,
      faq: [[copy.question, copy.answer], ...faq],
      introCollectionKeys: ['oneTap', 'small', 'dot', 'vandal'],
    }
  }
  return content
}

// Different starting tasks: leave space at the center, recognize a motif,
// or compare the silhouette of two animals. Derive sizes from the actual code.
const shapeExamples = {
  horizontal: {
    ids: ['wide-axis-apex', 'wide-axis-bolt', 'wide-axis-drift'],
    en: ['Three wide crosses at 1×', 'Thin cyan', 'Outlined white', 'Open red', 'Want a short dash with no vertical arms?'],
    ja: ['横長の十字を実寸で比較', '細いシアン', '白・輪郭あり', '中央が広い赤', '縦線のない横長ドットを試す'],
    es: ['Tres cruces anchas a 1×', 'Cian fina', 'Blanca con borde', 'Roja abierta', 'Probar una raya sin líneas verticales'],
    'pt-BR': ['Três cruzes largas em 1×', 'Ciano fina', 'Branca com contorno', 'Vermelha aberta', 'Testar um traço sem linhas verticais'],
    'zh-CN': ['三款横长十字的原尺寸对比', '青色细线', '白色描边', '红色大间隙', '试试没有竖线的横向短点'],
  },
  funny: {
    ids: ['pixel-sun', 'disco-core', 'radar-ping'],
    en: ['From a tiny sun to a radar ping', 'Pixel sun', 'Disco core', 'Radar ping'],
    es: ['Del sol al radar', 'Sol pixelado', 'Bola de disco', 'Radar'],
    'pt-BR': ['Do sol ao radar', 'Sol pixelado', 'Globo de discoteca', 'Radar'],
    'zh-CN': ['从小太阳到大雷达', '像素太阳', '迪斯科球', '雷达信号'],
  },
  cute: {
    ids: ['cat-pink', 'bunny-white', 'heart-pink'],
    es: ['Gato, conejo y corazón a 1×', 'Gato rosa', 'Conejo blanco', 'Corazón rosa'],
    'pt-BR': ['Gato, coelho e coração em 1×', 'Gato rosa', 'Coelho branco', 'Coração rosa'],
    'zh-CN': ['猫猫、兔兔和爱心的原尺寸对比', '粉色猫猫', '白色兔兔', '粉色爱心'],
  },
}

export function shapeShortlist(locale, key, content) {
  const group = shapeExamples[key]
  if (!group?.[locale]) return content
  const [quickPicksTitle, ...labels] = group[locale]
  return {
    ...content,
    quickPicksTitle,
    dashLink: key === 'horizontal' ? labels[3] : undefined,
    quickPicks: group.ids.map((id, i) => {
      const { width, height, color } = profileGeometry(getCatalogCrosshair(id))
      return { id, label: labels[i], reason: width + '×' + height + ' px\n' + color.toUpperCase() }
    }),
  }
}
