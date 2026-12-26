// The preview, drill and follow-up questions each address a different part of
// choosing a profile. Keep the comparison itself in previewFootprint.js so both
// the pre-rendered and interactive views measure the same catalog codes.
const scenarios = {
  sheriff: {
    nearby: ['dot', 'oneTap'], next: 'longRange', guides: ['centerDotOnOff', 'outlinesOnOff'], tool: 'decoder',
    en: {
      title: 'VALORANT Sheriff crosshair codes',
      intro: 'Try two white size-2 dots for Sheriff shots. One adds short lines around the dot. Compare how much of a distant target each one covers.',
      body: [
        'In the Range, put the white dot on the edge of a distant target. Move it inward until you can just see the edge again on the other side.',
        'Repeat with the thicker center. If you lose the edge, use the dot alone. If you lose the dot between shots, keep the short lines.',
      ],
      faq: [
        ['Why do two size-2 dots take up different amounts of space?', 'The size setting covers only the dot. The thicker profile also draws inner lines with thickness 4.'],
        ['Can I keep a dark edge without the extra lines?', 'Yes. The first white dot has an outline with both inner and outer lines off.'],
      ],
    },
    es: {
      title: 'Códigos de mira para Sheriff en VALORANT',
      intro: 'Prueba dos puntos blancos de tamaño 2 con la Sheriff. Uno lleva líneas cortas. Compara cuánto tapan a un rival lejano.',
      body: [
        'En el campo de tiro, coloca el punto blanco al borde de un blanco lejano. Deslízalo hacia dentro hasta que el borde asome por el otro lado.',
        'Repite con el centro grueso. Si pierdes de vista el borde, usa solo el punto. Si pierdes el punto entre disparos, conserva las líneas.',
      ],
      faq: [
        ['¿Por qué dos puntos de tamaño 2 ocupan espacios distintos?', 'El tamaño solo se aplica al punto. El perfil más grueso también dibuja líneas interiores de grosor 4.'],
        ['¿Puedo mantener el contorno sin las líneas?', 'Sí. El primer punto blanco lleva contorno, con las líneas interiores y exteriores desactivadas.'],
      ],
    },
    'pt-BR': {
      title: 'Códigos de mira para Sheriff no VALORANT',
      intro: 'Teste dois pontos brancos de tamanho 2 com a Sheriff. Um deles tem linhas curtas. Compare quanto do alvo cada um cobre de longe.',
      body: [
        'No estande de tiro, coloque o ponto branco na borda de um alvo distante. Mova a mira para dentro até a borda aparecer do outro lado.',
        'Repita com o centro grosso. Se perder a borda de vista, use só o ponto. Se perder o ponto entre os tiros, mantenha as linhas.',
      ],
      faq: [
        ['Por que dois pontos de tamanho 2 ocupam espaços diferentes?', 'O tamanho vale só para o ponto. O perfil mais grosso também tem linhas internas de espessura 4.'],
        ['Dá para manter a borda escura sem as linhas?', 'Sim. O primeiro ponto branco usa contorno com as linhas internas e externas desligadas.'],
      ],
    },
    'zh-CN': {
      title: '无畏契约警长准星代码',
      intro: '警长单发可以先试这两个粗细为 2 的白点。其中一款还带短线，看看哪款在远处挡得更少。',
      body: [
        '在靶场把白点贴到远处靶子的边缘。慢慢往靶心移，直到被遮住的边缘从白点另一侧露出来。',
        '换加粗款再试一次。要是总看不清靶子边缘，就用单独的白点。两枪之间容易跟丢白点，就保留短线。',
      ],
      faq: [
        ['中心点粗细都是 2，为什么大小差这么多？', '粗细 2 只算中心点。加粗款还开了内线，内线粗细为 4。'],
        ['不用短线也能留一道深色边吗？', '可以。第一款白点开着轮廓，内线和外线都关了。'],
      ],
    },
    ja: {
      title: 'VALORANT シェリフ用クロスヘアコード',
      intro: 'シェリフで厚さ2の白いドットを2つ試します。片方は短いライン付き。遠くの標的がどれくらい隠れるか比べましょう。',
      body: [
        '射撃場で遠くの標的の端に白いドットを合わせます。反対側から端が見えるまで、ゆっくり内側に動かします。',
        '中央が太い方でも試します。標的の端を見失うならドットだけ、次の一発までに点を見失うならライン付きがおすすめです。',
      ],
      faq: [
        ['同じ厚さ2のドットでも大きさが違うのはなぜ？', '厚さ2はドットだけの設定です。太い方には厚さ4のインナーラインもあります。'],
        ['ラインを消しても暗い輪郭は残せる？', 'はい。最初の白いドットは輪郭をオンにして、インナーとアウターの両方をオフにしています。'],
      ],
    },
  },
  visibility: {
    nearby: ['withOutlines', 'cyan'], next: 'white', guides: ['outlinesOnOff', 'invisible'], tool: 'preview',
    en: {
      title: 'VALORANT crosshair visibility on light and dark maps',
      intro: 'Find the background where you lose your crosshair. Try the same shape against sky, wall and shadow before choosing a color.',
      body: [
        'Start with the spot where your crosshair blends in most. Look away, then see if you can find the center again without zooming in.',
        'Keep the shape and try another color. Recheck the other backgrounds before copying, especially if you often aim along a bright roofline.',
      ],
      faq: [
        ['Why can the crosshair look clear with a low contrast ratio?', 'An outline can separate the mark from the wall. The number only compares the main color with the sampled background.'],
        ['What if two colors look equally clear?', 'Check a busy edge in game. Pick the color you can still follow as you move from a bright surface into shade.'],
      ],
    },
    es: {
      title: 'Visibilidad de las miras de VALORANT en fondos claros y oscuros',
      intro: 'Descubre dónde pierdes de vista la mira. Prueba la misma forma sobre el cielo, una pared y una zona en sombra antes de elegir color.',
      body: [
        'Empieza por el fondo donde más se confunda la mira. Aparta la vista y comprueba si encuentras el centro sin ampliar la imagen.',
        'Conserva la forma y prueba otro color. Antes de copiarlo, revisa los demás fondos, sobre todo si sueles apuntar al borde de un tejado a contraluz.',
      ],
      faq: [
        ['¿Por qué veo bien la mira si el contraste es bajo?', 'El contorno puede separar la mira de la pared. La cifra solo compara el color principal con la muestra de fondo.'],
        ['¿Y si veo dos colores igual de bien?', 'Prueba una esquina con muchos detalles en el juego. Elige el que sigas viendo al pasar de la luz a la sombra.'],
      ],
    },
    'pt-BR': {
      title: 'Visibilidade das miras do VALORANT em fundos claros e escuros',
      intro: 'Descubra onde sua mira some. Teste o mesmo formato contra o céu, uma parede e uma área de sombra antes de escolher a cor.',
      body: [
        'Comece pelo fundo em que a mira mais se confunde com a cena. Desvie o olhar e veja se encontra o centro sem dar zoom.',
        'Mantenha o formato e teste outra cor. Confira os demais fundos antes de copiar, principalmente se costuma mirar na beirada de um telhado contra a luz.',
      ],
      faq: [
        ['Por que enxergo a mira mesmo com pouco contraste?', 'O contorno pode destacar a mira na parede. O número só compara a cor principal com a amostra do fundo.'],
        ['E se duas cores parecerem igualmente visíveis?', 'Teste uma quina cheia de detalhes no jogo. Escolha a cor que conseguir acompanhar ao passar da luz para a sombra.'],
      ],
    },
    'zh-CN': {
      title: '无畏契约准星颜色与明暗背景对比',
      intro: '先找出你在哪种背景下容易看丢准星。把同一个形状放到天空、墙面和阴影前试过，再挑颜色。',
      body: [
        '先看准星最容易融进背景的地方。移开视线再看回来，不放大能不能找到中心？',
        '保留形状，换个颜色。复制前再看其他背景，尤其是经常架枪的亮处，比如逆光的屋顶边缘。',
      ],
      faq: [
        ['为什么对比度低，我却看得很清楚？', '描边能帮你分清准星和墙面。数字只比较准星主色和取样背景的亮度。'],
        ['两个颜色都看得清怎么选？', '进游戏找个纹理复杂的拐角，从亮处瞄到阴影里，看哪个颜色更容易一路跟住。'],
      ],
    },
    ja: {
      title: 'VALORANT クロスヘアの見やすさを明暗で比較',
      intro: 'どんな背景でクロスヘアを見失うか、空・壁・日陰に同じ形を重ねてから色を選びましょう。',
      body: [
        'まず背景にいちばん溶け込む場所を見ます。一度目をそらし、拡大せずに中心を探してみてください。',
        '形を保ったまま色を変えます。逆光の屋根の縁など、よく狙う場所を含めてほかの背景も確認してからコピーしましょう。',
      ],
      faq: [
        ['コントラスト比が低いのに見やすいのはなぜ？', '輪郭が壁との境目を際立たせることがあります。数値はメインの色と背景のサンプルだけを比べています。'],
        ['2色とも見やすいときは？', 'ゲーム内で模様の多い角を選び、明るい所から日陰に照準を動かしても見失いにくい色を残しましょう。'],
      ],
    },
  },
  guardian: {
    nearby: ['oneTap', 'openCenter'], next: 'sheriff', guides: ['gapOffset', 'dotVsCross'], tool: 'generator',
    en: {
      title: 'VALORANT Guardian crosshair codes for single shots',
      intro: 'Try an open cyan cross and a tiny white center with the Guardian. Can you place the next shot without losing sight of the target?',
      body: [
        'Pick two targets at the same height. Tap once at the first, then move straight across to the second and pause before firing.',
        'Check whether the open gap helps you see the second target or makes you hesitate over the exact center. Repeat with the white mark.',
      ],
      faq: [
        ['How can I narrow the gap without shortening the arms?', 'The cyan cross uses inner offset 2. Try 1 and keep the length at 4.'],
        ['Is the white option a pure dot?', 'It adds short inner lines to a size-1 dot. Turn those lines off for a single point.'],
      ],
    },
    es: {
      title: 'Miras de VALORANT para disparos sueltos con Guardian',
      intro: 'Prueba una cruz cian abierta y un centro blanco diminuto con la Guardian. ¿Puedes alinear el siguiente tiro sin perder de vista el blanco?',
      body: [
        'Elige dos blancos a la misma altura. Dispara una vez al primero, desplaza la mira en horizontal hasta el segundo y haz una pausa antes de disparar.',
        'Fíjate si el hueco te ayuda a ver el segundo blanco o te hace dudar de dónde está el centro. Repite con la marca blanca.',
      ],
      faq: [
        ['¿Cómo cierro el hueco sin acortar los brazos?', 'La cruz cian usa una separación interior de 2. Prueba con 1 y deja la longitud en 4.'],
        ['¿La mira blanca es solo un punto?', 'Tiene líneas interiores cortas y un punto de tamaño 1. Desactiva esas líneas si quieres solo el punto.'],
      ],
    },
    'pt-BR': {
      title: 'Miras do VALORANT para tiros únicos de Guardian',
      intro: 'Teste uma cruz ciano aberta e um centro branco bem pequeno com a Guardian. Consegue alinhar o próximo tiro sem perder o alvo de vista?',
      body: [
        'Escolha dois alvos na mesma altura. Dê um tiro no primeiro, mova a mira na horizontal até o segundo e faça uma pausa antes de atirar.',
        'Veja se a abertura ajuda a enxergar o segundo alvo ou se você hesita para achar o centro exato. Repita com a marca branca.',
      ],
      faq: [
        ['Como reduzir o espaço sem encurtar as linhas?', 'A cruz ciano usa distância interna 2. Teste 1 e mantenha o comprimento em 4.'],
        ['A mira branca é só um ponto?', 'Ela tem linhas internas curtas e um ponto de tamanho 1. Desative as linhas para ficar só com o ponto.'],
      ],
    },
    'zh-CN': {
      title: '无畏契约戍卫单点准星代码',
      intro: '戍卫单点可以试试留空的青色十字和小白点带短线的组合。切到下一个目标时，还能看清它吗？',
      body: [
        '在靶场挑两个一样高的目标。朝第一个点一枪，水平拉到第二个，先停一下再开枪。',
        '留空的十字能让你看清第二个目标，还是会让你犹豫中心到底在哪？换白色款再试一次。',
      ],
      faq: [
        ['不想缩短线条，怎么把中间收紧？', '青色十字的内线偏移为 2。长度保持 4，试着把偏移调到 1。'],
        ['白色款是纯圆点吗？', '它在粗细为 1 的中心点上叠了短内线。关掉内线就只剩一个点。'],
      ],
    },
    ja: {
      title: 'VALORANT ガーディアンの単発撃ち用クロスヘアコード',
      intro: 'ガーディアンで、中央が開いたシアンの十字と小さな白い印を比較。標的を見失わずに次の一発を合わせられるか試しましょう。',
      body: [
        '同じ高さの標的を2つ選びます。片方に1発撃ったら、もう片方まで水平に照準を動かし、一度止めてから撃ちます。',
        '十字の隙間から次の標的を捉えやすいか、それとも中心の位置に迷うかを確認します。白い印でも試しましょう。',
      ],
      faq: [
        ['ラインの長さを変えずに隙間を狭めるには？', 'シアンの十字のインナーラインはオフセット2です。長さ4のままオフセットを1にしてみてください。'],
        ['白い印はドットだけ？', '厚さ1のドットに短いインナーラインが重なります。ラインをオフにすると点だけになります。'],
      ],
    },
  },
  outlaw: {
    nearby: ['openCenter', 'marshal'], next: 'withOutlines', guides: ['placement', 'outlinesOnOff'], tool: 'preview',
    en: {
      title: 'VALORANT Outlaw crosshairs for pre-aim',
      intro: 'Line up an angle before scoping with the Outlaw. These primary crosshairs leave a wide gap around the point you plan to hold.',
      body: [
        'Choose a doorway. Before you scope, line up the gap just beyond the doorframe and check whether a side arm blends into the edge.',
        'Scope in without moving the mouse. If you keep correcting sideways, try a narrower gap and repeat from the same spot.',
      ],
      faq: [
        ['Why do both previews show zero at 6×6?', 'The arms start outside that square. Switch to 12×12 to see the edge of the white outline.'],
        ['Does the preview show the Outlaw scope?', 'It shows the primary crosshair before you zoom. Check the reticle inside the scope separately in game.'],
      ],
    },
    es: {
      title: 'Miras de VALORANT para preapuntar con Outlaw',
      intro: 'Alinea el ángulo antes de usar la óptica de la Outlaw. Estas miras principales dejan un hueco amplio alrededor del punto que vigilas.',
      body: [
        'Elige una puerta. Antes de usar la óptica, centra el hueco justo al lado del marco. Fíjate si un brazo de la cruz se confunde con el borde.',
        'Activa el zoom sin mover el ratón. Si siempre corriges hacia un lado, reduce el hueco y repite desde el mismo sitio.',
      ],
      faq: [
        ['¿Por qué las dos miras marcan cero en 6×6?', 'Los brazos empiezan fuera del cuadrado. Pasa a 12×12 para ver el contorno de la cruz blanca.'],
        ['¿La vista previa muestra la óptica de la Outlaw?', 'Ves la mira principal antes de usar el zoom. Comprueba la retícula de la óptica por separado en el juego.'],
      ],
    },
    'pt-BR': {
      title: 'Miras do VALORANT para posicionar a Outlaw antes do zoom',
      intro: 'Alinhe a mira antes de abrir a luneta da Outlaw. Estas miras primárias deixam um espaço amplo em torno do ponto que você está segurando.',
      body: [
        'Escolha uma porta. Antes de abrir a luneta, alinhe o centro bem ao lado do batente e veja se uma das linhas se confunde com a borda.',
        'Abra a luneta sem mexer o mouse. Se sempre precisar corrigir para o lado, diminua a abertura e repita do mesmo lugar.',
      ],
      faq: [
        ['Por que as duas miras marcam zero em 6×6?', 'As linhas começam fora do quadrado. Passe para 12×12 para ver o contorno da cruz branca.'],
        ['A prévia mostra a luneta da Outlaw?', 'Você vê a mira primária antes do zoom. Confira a retícula da luneta separadamente no jogo.'],
      ],
    },
    'zh-CN': {
      title: '无畏契约莽侠开镜前预瞄准星',
      intro: '用莽侠架点时，先看开镜前的主准星。这两款十字的中心都留了较大的空隙，方便对照门框找预瞄位置。',
      body: [
        '找一扇门，先不开镜，把十字的空隙对在门框旁边。看看侧面的短线会不会和门框边缘连成一片。',
        '鼠标别动，开镜检查位置。如果总要往旁边修正，就缩小间距，站在原地再试一次。',
      ],
      faq: [
        ['为什么 6×6 方格里两款都是 0？', '四条线都在小框外。切到 12×12，就能看到白色十字的轮廓进入方格。'],
        ['预览里能看到莽侠的开镜准星吗？', '这里显示开镜前的主准星。镜内的瞄准标记要进游戏单独确认。'],
      ],
    },
    ja: {
      title: 'VALORANT アウトローで覗く前のクロスヘア',
      intro: 'アウトローでスコープを覗く前の置き方を比べます。どちらのプライマリクロスヘアも中央に広い隙間があります。',
      body: [
        'ドア枠のすぐ横に十字の中心を置きます。スコープを覗く前に、横のラインが枠と重なって見えなくならないか確認します。',
        'マウスを動かさずにスコープを覗きます。毎回横に修正するなら、隙間を狭めて同じ場所から試してください。',
      ],
      faq: [
        ['6×6で両方とも0になるのはなぜ？', 'ラインは小さな枠の外側から始まります。12×12にすると白い十字の輪郭が枠に入ります。'],
        ['アウトローのスコープ内も見られる？', 'ここで表示するのはズーム前のプライマリクロスヘアです。スコープ内の照準はゲームで別に確認してください。'],
      ],
    },
  },
  marshal: {
    nearby: ['outlaw', 'dot'], next: 'visibility', guides: ['innerVsOuter', 'placement'], tool: 'decoder',
    en: {
      title: 'VALORANT Marshal crosshairs for switching angles',
      intro: 'Move between two angles before scoping with the Marshal. Compare a lone white dot with a smaller one framed by four outer marks.',
      body: [
        'Pick a dark corner and a bright one. Move your aim between them without scoping, then stop and check which white center you find first.',
        'Repeat in the opposite direction. If your eye catches a side mark instead of the center, try the single dot.',
      ],
      faq: [
        ['Can I keep the small dot and remove the four marks?', 'Yes. Turn off outer lines in the second profile. Its center dot and outline are separate settings.'],
        ['Does this test predict where a no-scope shot will land?', 'It only compares how quickly you can find the primary crosshair. Check shots and the scoped view in game.'],
      ],
    },
    es: {
      title: 'Miras de VALORANT para cambiar de ángulo con Marshal',
      intro: 'Cambia de ángulo antes de usar la óptica de la Marshal. Compara un punto blanco solo con otro más pequeño rodeado de cuatro marcas.',
      body: [
        'Elige una esquina oscura y otra clara. Pasa de una a otra sin usar la óptica y detente para ver qué centro blanco encuentras antes.',
        'Repite en sentido contrario. Si te fijas en una marca lateral en vez de en el centro, prueba el punto solo.',
      ],
      faq: [
        ['¿Puedo conservar el punto pequeño y quitar las cuatro marcas?', 'Sí. Desactiva las líneas exteriores del segundo perfil. El punto y el contorno se ajustan por separado.'],
        ['¿La prueba indica dónde impactará un tiro sin zoom?', 'Solo compara lo rápido que encuentras la mira principal. Comprueba los disparos y la vista con zoom en el juego.'],
      ],
    },
    'pt-BR': {
      title: 'Miras do VALORANT para trocar de ângulo com a Marshal',
      intro: 'Troque de ângulo antes de abrir a luneta da Marshal. Compare um ponto branco sozinho com outro menor cercado por quatro marcas.',
      body: [
        'Escolha um canto escuro e outro claro. Leve a mira de um para o outro sem abrir a luneta e pare para ver qual centro branco encontra primeiro.',
        'Repita no sentido contrário. Se uma marca lateral chamar mais atenção que o centro, teste o ponto sozinho.',
      ],
      faq: [
        ['Posso manter o ponto pequeno e tirar as quatro marcas?', 'Sim. Desligue as linhas externas no segundo perfil. O ponto central e o contorno têm ajustes separados.'],
        ['O teste indica onde o tiro sem zoom vai acertar?', 'Ele só compara a rapidez com que você encontra a mira primária. Confira os tiros e a visão pela luneta no jogo.'],
      ],
    },
    'zh-CN': {
      title: '无畏契约飞将换点预瞄准星',
      intro: '用飞将换架枪位置，开镜前能不能马上找到中心？对比单独的白点和四周带短线的小白点。',
      body: [
        '选一个暗角和一个亮角。先不开镜，把准星从一边拉到另一边，停下来看哪个白点更好找。',
        '反方向再做一次。如果视线总被旁边的短线带走，就试试单独的白点。',
      ],
      faq: [
        ['可以只留小白点，去掉四周的标记吗？', '可以。关掉第二款的外线，中心点和轮廓可以单独保留。'],
        ['这样能判断不开镜时子弹打在哪吗？', '这项练习只能比较你找回主准星的速度。实际落点和开镜画面要进游戏确认。'],
      ],
    },
    ja: {
      title: 'VALORANT マーシャルで射線を切り替えるクロスヘア',
      intro: 'マーシャルでスコープを覗く前に射線を切り替えます。白いドット単体と、4つの印で囲んだ小さなドットを比較しましょう。',
      body: [
        '暗い角と明るい角を選びます。スコープを覗かずに片方からもう片方へ照準を動かして止め、どちらの白い点を先に見つけられるか確認します。',
        '逆方向でも試しましょう。中心よりも横の印に目が行くなら、ドットだけの方を試してください。',
      ],
      faq: [
        ['小さなドットを残して周りの印だけ消せる？', 'はい。2つ目のアウターラインをオフにします。センタードットと輪郭は別々に設定できます。'],
        ['腰撃ちの着弾位置もわかる？', 'ここで比べるのはプライマリクロスヘアの見つけやすさです。着弾位置やスコープ内の見え方はゲームで確認してください。'],
      ],
    },
  },
  burst: {
    nearby: ['static', 'vandal'], next: 'spray', guides: ['firingError', 'staticVsDynamic'], tool: 'decoder',
    en: {
      title: 'VALORANT crosshair codes for short bursts',
      intro: 'Compare two short crosses between bursts. Their inner lines match, but the outlined cyan cross covers more of the center than the red one.',
      body: [
        'In the Range, fire a short burst at a wall mark. Pause and line up on that same mark again before the next burst.',
        'Keep the distance and pause the same. If the mark disappears under the cyan outline, try red. If you lose the red cross, try the outline.',
      ],
      faq: [
        ['Does a still cross mean I can fire accurately again?', 'Both profiles have the firing error indicator off. A fixed shape gives no signal that accuracy has recovered.'],
        ['How do I test the outline by itself?', 'Duplicate the cyan profile, turn off its outline and leave the color, length and thickness unchanged.'],
      ],
    },
    es: {
      title: 'Códigos de mira para ráfagas cortas en VALORANT',
      intro: 'Compara dos cruces cortas entre ráfagas. Las líneas interiores son iguales, pero la cruz cian con contorno cubre más centro que la roja.',
      body: [
        'En el campo de tiro, dispara una ráfaga corta a una marca de la pared. Haz una pausa y vuelve a apuntar a la misma marca antes de la siguiente.',
        'Mantén la distancia y la pausa. Si el contorno de la cruz cian tapa la marca, prueba la cruz roja. Si pierdes la roja, prueba la que lleva contorno.',
      ],
      faq: [
        ['¿Una cruz quieta significa que ya puedo disparar con precisión?', 'Ambos perfiles desactivan el indicador de error de disparo. La forma fija no avisa de que hayas recuperado la precisión.'],
        ['¿Cómo pruebo solo el efecto del contorno?', 'Duplica el perfil cian y desactiva el contorno sin cambiar el color, la longitud ni el grosor.'],
      ],
    },
    'pt-BR': {
      title: 'Códigos de mira para rajadas curtas no VALORANT',
      intro: 'Compare duas cruzes curtas entre rajadas. As linhas internas são iguais, mas a cruz ciano com contorno cobre mais do centro que a vermelha.',
      body: [
        'No estande de tiro, dispare uma rajada curta em uma marca na parede. Faça uma pausa e volte a mirar na mesma marca antes da próxima rajada.',
        'Mantenha a distância e a pausa. Se o contorno da mira ciano esconder a marca, teste a vermelha. Se perder a vermelha, tente a com contorno.',
      ],
      faq: [
        ['A cruz parada indica que já posso atirar com precisão?', 'Os dois perfis deixam o indicador de erro de disparo desligado. A mira fixa não sinaliza quando a precisão volta.'],
        ['Como testar só o efeito do contorno?', 'Duplique o perfil ciano e desligue o contorno sem mudar a cor, o comprimento e a espessura.'],
      ],
    },
    'zh-CN': {
      title: '无畏契约短连发准星代码',
      intro: '两轮短连发之间，试试这两款短十字。它们的内线设置相同，带轮廓的青色款比红色款更挡中心。',
      body: [
        '在靶场对着墙上的一个记号打短连发。停一下，重新对准同一个记号再打下一轮。',
        '距离和停顿时间都保持不变。记号被青色款的轮廓挡住就换红色款，找不到红色十字就试带轮廓的那款。',
      ],
      faq: [
        ['十字不动，是不是说明精度已经恢复了？', '这两款都关了射击误差提示。准星保持静止，无法提示精度何时恢复。'],
        ['怎么单独试一下轮廓的影响？', '复制一份青色配置，只关轮廓，颜色、线长和粗细保持不变。'],
      ],
    },
    ja: {
      title: 'VALORANT 短いバースト撃ち用クロスヘアコード',
      intro: 'バーストの合間に短い十字を2つ比較。インナーラインの設定は同じですが、輪郭付きのシアンは赤よりも中央を広く覆います。',
      body: [
        '射撃場で壁の印に短いバーストを撃ちます。少し間を置いて同じ印に照準を戻し、次のバーストを撃ちます。',
        '距離と間隔をそろえます。シアンの十字の輪郭で印が隠れるなら赤、赤を見失うなら輪郭付きを試しましょう。',
      ],
      faq: [
        ['十字が動かなければ次の弾は正確に飛ぶ？', 'どちらも射撃エラー表示はオフです。固定された十字からは射撃精度が戻ったか判断できません。'],
        ['輪郭の違いだけを試すには？', 'シアンの設定を別のプロファイルにも保存し、色・長さ・厚さを変えずに輪郭だけをオフにします。'],
      ],
    },
  },
  spray: {
    nearby: ['phantom', 'vandal'], next: 'burst', guides: ['firingError', 'innerVsOuter'], tool: 'generator',
    en: {
      title: 'VALORANT crosshairs for spray practice',
      intro: 'Try long white lines or short red marks while practicing spray control. Check whether you can see both the aiming point and the impacts around it.',
      body: [
        'Choose a wall seam and fire a short spray beside it. After you stop, trace the impacts back to your starting point.',
        'Repeat on a clean patch from the same distance. If the white arms cover nearby marks, try the spaced red pairs. If you lose the center, try the longer lines.',
      ],
      faq: [
        ['Will the red marks follow each bullet?', 'They stay in fixed positions. Check the marks on the wall to see where your shots landed.'],
        ['How do I keep the red center and remove the second set of marks?', 'Turn off outer lines. The four inner marks stay in place with offset 1.'],
      ],
    },
    es: {
      title: 'Miras de VALORANT para practicar el control del spray',
      intro: 'Prueba líneas blancas largas o marcas rojas cortas al practicar el spray. Comprueba si ves a la vez dónde apuntas y los impactos de alrededor.',
      body: [
        'Elige una junta de la pared y haz un spray breve a su lado. Cuando pares, sigue los impactos hasta el punto de partida.',
        'Repite en una zona limpia a la misma distancia. Si los brazos blancos tapan los impactos, prueba los pares de marcas rojas. Si pierdes el centro, vuelve a las líneas largas.',
      ],
      faq: [
        ['¿Las marcas rojas siguen cada bala?', 'Se quedan fijas. Mira los impactos de la pared para ver dónde han acabado los disparos.'],
        ['¿Cómo conservo el centro rojo y quito las marcas de fuera?', 'Desactiva las líneas exteriores. Las cuatro marcas interiores mantienen una separación de 1.'],
      ],
    },
    'pt-BR': {
      title: 'Miras do VALORANT para treinar controle de spray',
      intro: 'Teste linhas brancas longas ou marcas vermelhas curtas no treino de spray. Veja se consegue acompanhar o ponto de mira e os impactos ao redor.',
      body: [
        'Escolha uma emenda na parede e faça um spray curto ao lado dela. Ao parar, siga as marcas dos tiros até o ponto de partida.',
        'Repita em uma área limpa à mesma distância. Se as linhas brancas cobrirem os impactos, tente os pares de marcas vermelhas. Se perder o centro, volte às linhas longas.',
      ],
      faq: [
        ['As marcas vermelhas acompanham cada bala?', 'Elas ficam paradas. Confira os impactos na parede para ver onde os tiros acertaram.'],
        ['Como manter o centro vermelho e tirar as marcas de fora?', 'Desative as linhas externas. As quatro marcas internas continuam com distância 1.'],
      ],
    },
    'zh-CN': {
      title: '无畏契约压枪练习准星代码',
      intro: '压枪练习可以试试白色长线和红色双短线。看看能不能同时看清起瞄点和旁边的弹孔。',
      body: [
        '找一条墙缝，在旁边扫几枪。停火后顺着弹孔往回看，找出起瞄的位置。',
        '保持距离，换一块干净的墙面再试。白色长线挡住附近弹孔就试试成对的红色短线。容易跟丢中心就换回长线。',
      ],
      faq: [
        ['红色短线会跟着每一发子弹移动吗？', '这些短线的位置固定。要看每一枪打在哪，可以对照墙上的弹孔。'],
        ['怎么保留红色中心，只去掉外围的短线？', '关掉外线即可。里面四条短线还会留在原处，偏移量为 1。'],
      ],
    },
    ja: {
      title: 'VALORANT スプレー練習用クロスヘアコード',
      intro: 'スプレー練習で白い長い線と赤い短い印を比較。狙った位置と周りの弾痕を同時に確認できるか試してください。',
      body: [
        '壁の継ぎ目を選び、その横に短く連射します。撃ち終わったら弾痕をたどって、最初に狙った位置を探します。',
        '同じ距離から弾痕のない場所でも繰り返します。白い線で弾痕が隠れるなら赤い二重の印、中央を見失うなら長い線を試しましょう。',
      ],
      faq: [
        ['赤い印は弾に合わせて動く？', '印の位置は固定です。実際の着弾位置は壁の弾痕で確認してください。'],
        ['赤い中心を残して外側の印だけ消すには？', 'アウターラインをオフにします。内側の4本はオフセット1の位置に残ります。'],
      ],
    },
  },
  longRange: {
    nearby: ['small', 'thin'], next: 'guardian', guides: ['makeDot', 'innerVsOuter'], tool: 'generator',
    en: {
      title: 'VALORANT crosshair codes for long range',
      intro: 'Two cyan dots cover the same single pixel in the 6×6 preview. See whether four marks farther out help you find that dot on a distant angle.',
      body: [
        'At your usual resolution, aim at a small distant detail. Check that you can see its edges on both sides of the dot.',
        'Look at the minimap and return to the target. If you struggle to find the dot again, try the version with four outer marks before increasing the dot size.',
      ],
      faq: [
        ['Why do both counts match at 6×6 but differ at 12×12?', 'Only the larger square reaches the four outer marks of the second profile. The center dot stays the same size.'],
        ['Does 6×6 represent a head at a specific distance?', 'It is a fixed square in the preview. Check the actual target size in game from the position you usually hold.'],
      ],
    },
    es: {
      title: 'Códigos de mira para larga distancia en VALORANT',
      intro: 'Dos puntos cian cubren el mismo píxel en el cuadro de 6×6. Prueba si las cuatro marcas exteriores te ayudan a encontrar ese punto a distancia.',
      body: [
        'Con tu resolución habitual, apunta a un detalle pequeño y lejano. Comprueba que veas sus bordes a ambos lados del punto.',
        'Mira el minimapa y vuelve al objetivo. Si te cuesta recuperar el punto, prueba la versión con cuatro marcas exteriores antes de agrandarlo.',
      ],
      faq: [
        ['¿Por qué coinciden las cifras en 6×6 y cambian en 12×12?', 'Solo el cuadro mayor llega a las cuatro marcas exteriores del segundo perfil. El punto central conserva su tamaño.'],
        ['¿El cuadro de 6×6 representa una cabeza a una distancia concreta?', 'Es un cuadro fijo de la vista previa. Comprueba el tamaño real del objetivo en el juego desde tu posición habitual.'],
      ],
    },
    'pt-BR': {
      title: 'Códigos de mira para longa distância no VALORANT',
      intro: 'Dois pontos ciano cobrem o mesmo pixel no quadrado de 6×6. Teste se as quatro marcas externas ajudam a encontrar o ponto de longe.',
      body: [
        'Na resolução que costuma usar, mire em um detalhe pequeno e distante. Confira se consegue ver as bordas dos dois lados do ponto.',
        'Olhe para o minimapa e volte ao alvo. Se tiver dificuldade para achar o ponto de novo, teste a versão com quatro marcas externas antes de aumentar o tamanho dele.',
      ],
      faq: [
        ['Por que os números são iguais em 6×6 e diferentes em 12×12?', 'Só o quadrado maior alcança as quatro marcas externas do segundo perfil. O ponto central mantém o tamanho.'],
        ['O quadrado de 6×6 representa uma cabeça a uma distância específica?', 'É um quadrado fixo da prévia. Confira o tamanho real do alvo no jogo a partir da sua posição habitual.'],
      ],
    },
    'zh-CN': {
      title: '无畏契约远距离准星代码',
      intro: '两个青色圆点在 6×6 方格里都只占同一个像素。架远点时，外围多出的四个标记能不能帮你更快找到中心？',
      body: [
        '用平时的游戏分辨率，瞄准远处一个小细节。看看圆点两侧还能不能看到目标边缘。',
        '瞥一眼小地图再看回目标。如果很难找回圆点，先试带四个外围标记的版本，再决定要不要把圆点调大。',
      ],
      faq: [
        ['为什么两款在 6×6 时格数相同，换到 12×12 就不一样了？', '方格变大后，第二款的四个外围标记也被算进来了。中心点大小没变。'],
        ['6×6 代表多少米外的头部大小？', '它是预览中固定大小的参考框。实际目标有多大，要在游戏里站到平常架枪的位置看。'],
      ],
    },
    ja: {
      title: 'VALORANT 遠距離用クロスヘアコード',
      intro: '2つのシアンドットは6×6の枠で同じ1ピクセルだけを覆います。外側の4つの印で、遠くを狙うときに点を探しやすくなるか試しましょう。',
      body: [
        '普段の解像度で遠くの小さな目印に照準を合わせます。点の両側に目印の端が見えるか確認します。',
        'ミニマップを見てから標的に視線を戻します。点を見つけにくければ、大きくする前に外側に4つの印がある方を試してください。',
      ],
      faq: [
        ['6×6では同じ数なのに12×12で変わるのはなぜ？', '大きい枠だけが2つ目の外側の印まで届きます。中央のドットの大きさは変わりません。'],
        ['6×6は何メートル先の頭の大きさ？', 'プレビュー上の固定サイズの枠です。実際の大きさはゲーム内で普段の立ち位置から確認してください。'],
      ],
    },
  },
}

export function completeCollectionUseCase(locale, key, content) {
  const scenario = scenarios[key]
  const copy = scenario?.[locale]
  if (!copy) return content
  return {
    ...content, ...copy,
    metaTitle: `${copy.title} | AimCodes`,
    metaDescription: copy.intro,
    introCollectionKeys: [key, ...scenario.nearby],
    relatedCollectionKeys: [scenario.next],
    relatedArticleKeys: scenario.guides,
    relatedToolKeys: [scenario.tool],
    selection: [], settings: [],
  }
}
