import { profileGeometry } from '../utils/profileGeometry.js'
import { detailCopy } from './content.js'

const localeIndex = { en: 0, es: 1, 'pt-BR': 2, 'zh-CN': 3, ja: 4 }

// A specific first edit for each design, in the order above. These are
// experiments for the player to try, not claims about hit probability.
const adjustments = {
  microGap: [
    'If the middle closes up at normal size, increase the inner offset by one before shortening the arms.',
    'Si el centro se cierra a tamaño normal, sube un punto la separación interior antes de acortar los brazos.',
    'Se o centro fechar em tamanho normal, aumente o deslocamento interno em um ponto antes de encurtar as linhas.',
    '原尺寸下看不见中间的空隙时，先把内线间距加 1，长度暂时不动。',
    '等倍で中心がつぶれるなら、線を短くする前にインナーのオフセットを1増やします。',
  ],
  tapDot: [
    'Switch off the inner lines for one round in the range. If you lose the dot after a shot, switch them back on and increase the offset.',
    'Desactiva las líneas interiores en la práctica. Si pierdes el punto tras disparar, actívalas y aumenta la separación.',
    'Desligue as linhas internas no treino. Se perder o ponto depois do tiro, ligue de novo e aumente o deslocamento.',
    '在靶场关掉内线试射。如果开枪后找不到点，再打开内线并加大间距。',
    '射撃場でインナーをオフにします。撃った後に点を見失うならオンに戻し、オフセットを広げます。',
  ],
  compactCross: [
    'If the arms merge into a block, reduce inner thickness by one and check the corner of a doorway again.',
    'Si los brazos se funden en un bloque, reduce el grosor interior un punto y vuelve a apuntar al marco de una puerta.',
    'Se as linhas virarem um bloco, reduza a espessura interna em um ponto e mire no canto da porta de novo.',
    '十字挤成方块时，把内线粗细减 1，再对着门框的转角看一眼。',
    '十字が四角に見えるならインナーの厚さを1下げ、ドアの角にもう一度合わせます。',
  ],
  openCross: [
    'Place a distant target inside the gap. If it floats between the arms, bring the inner lines one step closer.',
    'Encuadra un objetivo lejano en el hueco. Si sobra demasiado espacio, acerca las líneas interiores un punto.',
    'Enquadre um alvo distante na abertura. Se sobrar espaço, aproxime as linhas internas em um ponto.',
    '把远处的靶子框在中间。留白太多、中心不好判断时，把内线间距减 1。',
    '隙間に遠くの的を入れてみます。余白が広すぎるなら、インナーのオフセットを1下げます。',
  ],
  tracker: [
    'Follow a moving bot across a wall edge. If the leading arm hides the next target, shorten the horizontal lines first.',
    'Sigue un bot al cruzar una esquina. Si el brazo delantero tapa el siguiente objetivo, acorta primero las líneas horizontales.',
    'Acompanhe um bot passando por uma quina. Se a ponta cobrir o próximo alvo, encurte primeiro as linhas horizontais.',
    '跟着移动靶横扫过墙角。前端挡住下一个目标时，先把横线缩短。',
    '動くボットを壁際まで追い、進行方向の線が次の的を隠すなら横線から短くします。',
  ],
  twinLine: [
    'Hide the outer set and keep the inner cross fixed. Bring the outer marks back only if they help you find the center between bursts.',
    'Oculta las líneas exteriores sin tocar la cruz interior. Recupéralas solo si te ayudan a encontrar el centro entre ráfagas.',
    'Oculte as linhas externas sem mudar a cruz interna. Ative de novo se elas ajudarem a achar o centro entre rajadas.',
    '保留内层十字，关掉外线打两组短连发。只有在找回中心时确实需要外圈标记，再把它打开。',
    '内側の十字はそのままでアウターをオフにします。バーストの合間に中心を探しにくければ戻します。',
  ],
  pinpoint: [
    'Keep the dot size fixed. Move the outer marks inward until you can pick up the dot quickly without joining the marks.',
    'Conserva el tamaño del punto. Acerca las marcas exteriores hasta localizarlo rápido sin que lleguen a tocarlo.',
    'Mantenha o tamanho do ponto. Aproxime as marcas externas até achar o ponto rápido, sem deixar que encostem nele.',
    '固定中心点大小，把外线一点点往内收，直到能快速找到点，又没和点连在一起。',
    '点の大きさを固定し、点に触れずに見つけやすくなる位置まで外側の線を近づけます。',
  ],
  outerMark: [
    'Keep the inner tick on a corner and compare outer lines on and off. Reduce outer opacity if your eyes follow the outer marks.',
    'Mantén la marca interior en una esquina y alterna las líneas exteriores. Si te distraen, baja su opacidad.',
    'Mantenha a marca interna na quina e alterne as linhas externas. Se chamarem muita atenção, diminua a opacidade delas.',
    '用内线对住墙角，开关外线做对照。如果视线总被外线带跑，降低外线透明度数值。',
    '内側の印を角に合わせて外側の線を切り替えます。外側に目が行くなら不透明度を下げます。',
  ],
  tallAxis: [
    'Set the long vertical arms against a door frame. If the top arm hides the edge above a target, shorten only the vertical length.',
    'Alinea los brazos verticales con una puerta. Si el superior tapa el borde sobre el objetivo, acorta solo la longitud vertical.',
    'Alinhe as linhas verticais ao batente. Se a de cima esconder a borda acima do alvo, encurte só o comprimento vertical.',
    '把竖线贴住门框。如果上方线段盖住了目标上沿，只缩短竖线，横线不动。',
    '縦線をドア枠に沿わせ、的の上端が隠れるなら縦の長さだけを短くします。',
  ],
  wideAxis: [
    'Sweep across two targets at the same height. Shorten the horizontal arms if they overlap the second target before the center reaches it.',
    'Pasa por dos blancos a la misma altura. Acorta los brazos horizontales si tapan el segundo antes de que llegue el centro.',
    'Passe por dois alvos na mesma altura. Encurte as linhas horizontais se elas cobrirem o segundo antes do centro chegar.',
    '横扫同一高度的两个靶子。如果中心还没移到第二个靶子，横线就先挡住了它，试着只缩短横线。',
    '同じ高さの的を二つなぞります。中心が届く前に横線が次の的を隠すなら、横だけ短くします。',
  ],
  burstRing: [
    'Turn off the center dot to see how much of the ring remains. If the opening is hard to judge, restore the dot at size 1.',
    'Apaga el punto para ver el anillo solo. Si cuesta ubicar la abertura, vuelve a activar el punto con tamaño 1.',
    'Desligue o ponto para ver só o anel. Se for difícil localizar a abertura, ligue o ponto no tamanho 1.',
    '先关掉中心点看环形轮廓。圆心不好找时，再把中心点开到粗细 1。',
    'ドットを消してリングだけを確認。中心を取りづらければ、厚さ1でドットを戻します。',
  ],
  guardFrame: [
    'Fit the inner cross on a target and leave the outer frame outside it. Move only the frame outward if the two layers run together.',
    'Apunta con la cruz interior y deja el marco fuera del objetivo. Separa solo el marco si las dos capas se juntan.',
    'Mire com a cruz interna e deixe a moldura fora do alvo. Afaste só a moldura se as duas camadas se misturarem.',
    '内层十字压住目标，让外框留在目标之外。两层连在一起时，只调大外线间距。',
    '内側の十字で狙い、枠は的の外に置きます。二層がつながるなら外側だけ離します。',
  ],
  'funny-core': [
    'Check at 1× whether the edges merge with the center. If they do, move the nearest visible lines out one step.',
    'A 1×, fíjate si los bordes se juntan con el centro. Si ocurre, aleja un punto las líneas visibles más cercanas.',
    'Em 1×, veja se as bordas se misturam com o centro. Se isso acontecer, afaste um ponto as linhas visíveis mais próximas.',
    '按原尺寸看一眼边缘和中心。两边挤在一起时，把离中心最近的那组线往外挪一格。',
    '等倍で縁と中心が重なって見えたら、中心にいちばん近い線を1段階外にずらします。',
  ],
  'funny-wide': [
    'Watch the ends of the shape as you move sideways. If they cover both sides of a doorway, trim the horizontal lines.',
    'Mira los extremos al moverte de lado. Si cubren ambos lados de una puerta, recorta las líneas horizontales.',
    'Observe as pontas ao andar de lado. Se cobrirem os dois lados da porta, encurte as linhas horizontais.',
    '左右移动时留意图案两端。如果连门框两边都被挡住了，先缩短横线。',
    '横移動で両端を確認。ドアの両側が隠れる場合は横線を短くします。',
  ],
  'funny-tall': [
    'Aim along a ledge. If the top of the design hides the next level, trim its longest vertical line.',
    'Apunta al borde de una plataforma. Si el dibujo tapa el nivel superior, recorta la línea vertical más larga.',
    'Mire na beirada de uma plataforma. Se o desenho esconder o próximo nível, reduza a maior linha vertical.',
    '对准平台边缘。图案上沿挡住高处视野时，缩短最长的那组竖线。',
    '段差に合わせて上の段が隠れるなら、いちばん長い縦線を短くします。',
  ],
  'funny-frame': [
    'Frame the same detail on a wall at two distances. Widen the gap if the frame fills in at long range.',
    'Encuadra el mismo detalle de una pared a dos distancias. Abre más el hueco si el marco lo tapa de lejos.',
    'Enquadre um detalhe na parede de duas distâncias. Aumente o espaço se a moldura cobrir o detalhe de longe.',
    '分别在近处和远处框住墙上的同一块标记。如果远处的标记被边框盖住，调大间距。',
    '壁の同じ模様を近くと遠くから囲みます。遠くで枠が模様を隠すなら隙間を広げます。',
  ],
  'funny-character': [
    'Look at the character at 1× before editing. Turn off the outer lines once to see which part of its silhouette they draw.',
    'Mira el personaje a 1×. Desactiva un momento las líneas exteriores para identificar qué parte de la silueta dibujan.',
    'Veja o personagem em 1×. Desligue as linhas externas por um instante para descobrir qual parte do desenho elas formam.',
    '先按原尺寸看角色轮廓。关一下外线，看看它画出了图案的哪一部分，再动手改。',
    '等倍でキャラクターを見て、外側の線を一度消し、どの部分を描いているか確認します。',
  ],
  'funny-arcade': [
    'Check the icon without zoom. If the blocks run together, separate the inner and outer layers by one step.',
    'Mira el icono sin zoom. Si los bloques se juntan, separa un punto las capas interior y exterior.',
    'Confira o ícone sem zoom. Se os blocos se juntarem, afaste a camada externa da interna em um ponto.',
    '不放大看图标。如果像素块糊在一起，把内外两层之间的距离拉开一格。',
    '拡大せずにアイコンを確認。ブロックがつながるなら内側と外側の間隔を1広げます。',
  ],
  'funny-space': [
    'Try the outline against the sky, then against a dark doorway. Keep it only if you can still see the spaces between the lines.',
    'Prueba el contorno sobre el cielo y después en una puerta oscura. Consérvalo si aún ves los espacios entre líneas.',
    'Teste o contorno no céu e em uma porta escura. Mantenha se ainda der para ver os espaços entre as linhas.',
    '对着天空和暗门各试一次轮廓。确认线条之间仍有空隙，再决定要不要保留轮廓。',
    '空と暗い入口で輪郭を試し、線と線の隙間が残るかを見て決めます。',
  ],
  'funny-symbol': [
    'Read the symbol at normal size. If a stroke is missing, thicken that layer before making the whole symbol bigger.',
    'Mira el símbolo a tamaño normal. Si falta un trazo, engrosa esa capa antes de agrandar el símbolo entero.',
    'Veja o símbolo no tamanho normal. Se faltar um traço, engrosse essa camada antes de aumentar o símbolo todo.',
    '按原尺寸辨认符号。如果有笔画看不清，先加粗对应的那一层，别急着把整个图案放大。',
    '通常サイズで記号を確認。線が欠けて見えたら全体を大きくする前にその層を太くします。',
  ],
  'funny-glitch': [
    'Hold the center on a straight wall edge. Toggle the outer layer to tell the broken outline apart from the aiming point.',
    'Apunta al borde recto de una pared. Alterna la capa exterior para distinguir el borde roto del punto de mira.',
    'Mire na borda reta de uma parede. Alterne a camada externa para distinguir a borda quebrada do ponto de mira.',
    '对准笔直的墙边，开关外线，分清图案里的断裂边缘和真正的瞄准位置。',
    '壁のまっすぐな縁に合わせて外側の線を切り替え、途切れた形と狙う位置を見分けます。',
  ],
  'funny-party': [
    'Turn off the center dot for a moment. If the effect becomes hard to center, bring it back at size 1.',
    'Apaga el punto un momento. Si cuesta centrar el efecto, vuelve a activarlo con tamaño 1.',
    'Desligue o ponto por um instante. Se for difícil centralizar o efeito, ligue o ponto de novo no tamanho 1.',
    '暂时关掉中心点。如果特效的中心不好找，再打开中心点，把大小设为 1。',
    '中央の点を一度消します。中心が分かりづらければ、サイズ1で点を戻します。',
  ],
}

export const fitLabels = {
  en: {
    size: 'At normal size', edit: 'Edit this exact setup', compare: 'Try a change on the map',
    center: ['Clear more of the center', 'Mark more of the center'], width: ['Narrower', 'Wider'],
    height: ['Shorter', 'Taller'], ink: ['Fewer marked pixels', 'More marked pixels'],
    note: 'Center counts use the 6×6 square. Other settings may also change.',
  },
  es: {
    size: 'A tamaño normal', edit: 'Editar esta configuración', compare: 'Probar un cambio en el mapa',
    center: ['Despejar el centro', 'Marcar más el centro'], width: ['Más estrecha', 'Más ancha'],
    height: ['Más baja', 'Más alta'], ink: ['Menos píxeles marcados', 'Más píxeles marcados'],
    note: 'El centro se mide en el cuadrado de 6×6. También pueden cambiar otros ajustes.',
  },
  'pt-BR': {
    size: 'Em tamanho normal', edit: 'Editar esta configuração', compare: 'Testar uma mudança no mapa',
    center: ['Liberar mais o centro', 'Marcar mais o centro'], width: ['Mais estreita', 'Mais larga'],
    height: ['Mais baixa', 'Mais alta'], ink: ['Menos pixels marcados', 'Mais pixels marcados'],
    note: 'O centro é medido no quadrado de 6×6. Outros ajustes também podem mudar.',
  },
  'zh-CN': {
    size: '原尺寸下的样子', edit: '用这套参数开始编辑', compare: '换一款，在地图上对比',
    center: ['减少中心遮挡', '增加中心标记'], width: ['更窄', '更宽'],
    height: ['更矮', '更高'], ink: ['减少占用像素', '增加占用像素'],
    note: '中心遮挡按 6×6 方格计算。替代款的其他参数也可能不同。',
  },
  ja: {
    size: '等倍での見え方', edit: 'この設定から編集', compare: 'マップで違いを試す',
    center: ['中心を広く空ける', '中心の目印を増やす'], width: ['幅を狭く', '幅を広く'],
    height: ['縦を短く', '縦を長く'], ink: ['表示ピクセルを減らす', '表示ピクセルを増やす'],
    note: '中心は6×6マスで測定。ほかの設定も変わる場合があります。',
  },
}

export function profileFit(locale, item) {
  if (!item.designFamily) return detailCopy(locale, item)
  const { width, height, ink, color } = profileGeometry(item)
  const size = width + '×' + height
  const hex = color.toUpperCase()
  const bestFor = {
    en: `At 1×, this ${hex} sight spans ${size} px. The marks cover ${ink} pixels in total, counting overlapping strokes once.`,
    es: `A 1×, esta mira de color ${hex} mide ${size} px. Ocupa ${ink} píxeles en total, sin contar dos veces los trazos superpuestos.`,
    'pt-BR': `Em 1×, esta mira na cor ${hex} mede ${size} px. Ela ocupa ${ink} pixels no total, sem contar duas vezes as linhas sobrepostas.`,
    'zh-CN': `原尺寸预览中，这款准星的色号为 ${hex}，宽 ${width} 像素，高 ${height} 像素。图案共占 ${ink} 个像素，重叠处只计算一次。`,
    ja: `等倍では色は${hex}、幅${width}px、高さ${height}pxです。線が重なった部分は一度だけ数え、合計${ink}ピクセルを使います。`,
  }[locale]
  return { bestFor, tradeoff: adjustments[item.designFamily][localeIndex[locale]] }
}
