import { routePath } from './routes.js'
import { CONTACT_EMAIL, CONTACT_MAILTO } from '../config/contact.js'
import { japaneseTrust } from './japaneseContent.js'

export const TRUST_UPDATED_AT = '2026-10-09'

const content = {
  en: {
    about: {
      eyebrow: 'BUILT FOR PLAYERS',
      title: 'See the crosshair before you commit',
      intro: 'AimCodes is an independent player-made tool. Put a crosshair on a real map, compare it, and copy the code without opening VALORANT first.',
      sections: [
        { title: 'Why we built it', paragraphs: ['A code tells you nothing about screen space or whether the color disappears into a wall. AimCodes puts every shape on the same scenes so your eyes can make a fair call.'] },
        { title: 'How a code earns its spot', paragraphs: ['The site must be able to read the code and draw a real crosshair from it. Key pages also get a name-and-shape check, so a “cat” should not turn into a pig.'], bullets: ['The profile format gets checked first.', 'Lookalikes do not keep filling up the catalog.', 'Changing color updates the code you copy, not just the preview.', 'Pro settings change, so player names are a starting point — not a promise.'] },
        { title: 'What we will not put here', paragraphs: ['We update guides when the game, code format, or a reliable source changes. AimCodes does not offer cheats, account tools, or anything that connects to or changes your game client.'] },
      ],
    },
    privacy: {
      updatedAt: '2026-12-26',
      eyebrow: 'PRIVACY & COOKIES', title: 'Privacy and cookie notice', intro: 'This notice explains what AimCodes stores, what analytics we use, and what will change if advertising is enabled later.',
      sections: [
        { title: 'Analytics on this browser', paragraphs: [
          'You can use AimCodes without an account. Google Analytics 4 reports page visits, actions such as copying a code, traffic sources, device and browser details, and approximate location. We use these reports to find where players get stuck.',
          'Microsoft Clarity records page interactions for heatmaps and session replays. By default, we tell Clarity to keep analytics and advertising cookies off.',
          'Your choice for GA4 and Clarity applies to this browser. Clearing site data also clears your choice.',
        ] },
        { title: 'Historical records', paragraphs: ['The site no longer sells crosshair packs. We may retain past transaction records to handle support requests and meet applicable retention obligations.'] },
        { title: 'Local storage and cookies', paragraphs: ['Your language route, recently viewed crosshairs, preview choices, challenge state, and saved tactical boards may be stored in your browser. Analytics cookies may be used where permitted. Clearing site data removes locally stored preferences.'] },
        { title: 'Advertising and consent', paragraphs: ['AimCodes does not currently need an ad cookie to provide its tools. If Google ads are enabled, Google and its partners may use cookies or similar technologies to deliver, measure, and limit ads. Visitors in the EEA, United Kingdom, and Switzerland will be shown a Google-certified consent message before personalized advertising is used.'] },
        { title: 'Choices and contact', paragraphs: ['You can block or delete cookies in your browser. For a correction, privacy question, or removal request, use the contact options linked below. AimCodes does not sell personal information.'] },
      ],
    },
    terms: {
      eyebrow: 'TERMS & FAN CONTENT', title: 'Terms of use and fan-content notice', intro: 'These terms keep the tool useful, set expectations for code accuracy, and explain AimCodes’ relationship with Riot Games.',
      sections: [
        { title: 'Independent fan project', paragraphs: ['AimCodes is an independent fan-made project. Riot Games does not endorse, sponsor, or operate this website. VALORANT, Riot Games, and related marks and game materials belong to their respective owners.'], links: [{ label: 'Riot Games Legal Jibber Jabber', url: 'https://www.riotgames.com/en/legal' }] },
        { title: 'Using crosshair codes', paragraphs: ['Codes are provided for personal testing and convenience. A profile may feel different across resolutions, and player-labelled settings can change. Test a copied code in the practice range before using it in a match.'] },
        { title: 'Acceptable use', paragraphs: ['Do not use AimCodes to distribute malware, cheats, unauthorized game clients, or content that infringes another person’s rights. Automated access that harms availability or copies the full catalog without permission is not allowed.'] },
        { title: 'Corrections and rights requests', paragraphs: ['If a code, credit, trademark use, or image needs correction or removal, contact AimCodes with the affected URL and enough detail to review the request. We will investigate and update or remove material when appropriate.'] },
      ],
    },
    contact: {
      eyebrow: 'FOUND A BAD CODE?', title: 'Tell us what looks off', intro: `Wrong shape, dead code, confusing name, or a better idea? Email us at ${CONTACT_EMAIL}.`,
      sections: [
        { title: 'Crosshair and product fixes', paragraphs: ['Send the page link, crosshair name, what went wrong, and a recent source if you have one. That gives us enough to check it quickly.'], links: [{ label: 'Email the fix', url: CONTACT_MAILTO }] },
        { title: 'What to include', paragraphs: [`Add the page URL and enough detail for us to reproduce the issue. Send it to ${CONTACT_EMAIL}, and never include a password, account login, or other sensitive information.`] },
        { title: 'Rights and privacy requests', paragraphs: ['Identify the material or data concerned and the outcome you are requesting. We will use the information only to review and respond to the request.'] },
      ],
    },
    updated: 'Last updated', related: 'Site information', back: 'Browse crosshair codes',
  },
  es: {
    about: {
      eyebrow: 'HECHO POR JUGADORES', title: 'Mira cómo queda antes de copiarla', intro: 'AimCodes es una herramienta independiente creada por jugadores. Pon la mira sobre un mapa, compárala y copia el código sin abrir VALORANT.',
      sections: [
        { title: 'Por qué la hicimos', paragraphs: ['Un código no dice cuánto ocupa la mira ni si su color desaparece contra una pared. AimCodes pone cada forma en las mismas escenas para que tus ojos decidan en igualdad de condiciones.'] },
        { title: 'Cómo se gana un hueco en el catálogo', paragraphs: ['La web tiene que leer el código y dibujar una mira real. En las páginas clave también comprobamos nombre y forma, para que una mira “de gato” no termine pareciendo un cerdo.'], bullets: ['Primero comprobamos el formato del perfil.', 'Las formas idénticas no llenan el catálogo una y otra vez.', 'Cambiar el color modifica el código copiado, no solo la vista previa.', 'Los pros cambian de ajustes: sus nombres son un punto de partida, no una promesa.'] },
        { title: 'Lo que no vas a encontrar aquí', paragraphs: ['Actualizamos las guías cuando cambia el juego, el formato o una fuente fiable. AimCodes no ofrece trampas, herramientas de cuentas ni nada que se conecte o modifique el cliente del juego.'] },
      ],
    },
    privacy: {
      updatedAt: '2026-12-26',
      eyebrow: 'PRIVACIDAD Y COOKIES', title: 'Aviso de privacidad y cookies', intro: 'Este aviso explica qué guarda AimCodes, qué analítica usamos y qué cambiará si activamos publicidad más adelante.',
      sections: [
        { title: 'Analítica en este navegador', paragraphs: [
          'Puedes usar AimCodes sin crear una cuenta. Google Analytics 4 nos ayuda a detectar dificultades mediante datos de visitas, acciones como copiar códigos, fuentes de tráfico, dispositivo, navegador y ubicación aproximada.',
          'Microsoft Clarity registra interacciones para crear mapas de calor y grabaciones de sesiones. De forma predeterminada le indicamos que no almacene cookies de analítica ni de publicidad.',
          'Tu elección para GA4 y Clarity se aplica a este navegador. Al borrar los datos del sitio también se borra tu elección.',
        ] },
        { title: 'Registros históricos', paragraphs: ['Ya no vendemos paquetes de miras. Podemos conservar registros de transacciones anteriores para atender consultas y cumplir las obligaciones de conservación aplicables.'] },
        { title: 'Almacenamiento local y cookies', paragraphs: ['Tu navegador puede guardar el idioma, las miras recientes, las opciones de vista previa, el estado del reto y las pizarras tácticas. Se pueden usar cookies analíticas donde esté permitido. Borrar los datos del sitio elimina las preferencias locales.'] },
        { title: 'Publicidad y consentimiento', paragraphs: ['AimCodes no necesita una cookie publicitaria para ofrecer sus herramientas. Si activamos anuncios de Google, Google y sus socios podrán usar cookies o tecnologías similares para mostrar, medir y limitar anuncios. En el EEE, Reino Unido y Suiza mostraremos un mensaje de consentimiento certificado por Google antes de usar publicidad personalizada.'] },
        { title: 'Tus opciones y contacto', paragraphs: ['Puedes bloquear o borrar cookies desde el navegador. Para corregir datos, preguntar sobre privacidad o solicitar una retirada, usa las opciones de contacto. AimCodes no vende información personal.'] },
      ],
    },
    terms: {
      eyebrow: 'TÉRMINOS Y CONTENIDO DE FANS', title: 'Condiciones de uso y aviso de contenido de fans', intro: 'Estas condiciones fijan expectativas sobre la precisión de los códigos y explican la relación de AimCodes con Riot Games.',
      sections: [
        { title: 'Proyecto independiente de fans', paragraphs: ['AimCodes es un proyecto independiente creado por fans. Riot Games no avala, patrocina ni opera este sitio. VALORANT, Riot Games, sus marcas y materiales pertenecen a sus respectivos propietarios.'], links: [{ label: 'Riot Games Legal Jibber Jabber', url: 'https://www.riotgames.com/en/legal' }] },
        { title: 'Uso de los códigos', paragraphs: ['Los códigos se ofrecen para pruebas personales. Un perfil puede verse distinto según la resolución y los ajustes asociados a jugadores pueden cambiar. Pruébalo en el campo de tiro antes de una partida.'] },
        { title: 'Uso aceptable', paragraphs: ['No uses AimCodes para distribuir malware, trampas, clientes no autorizados ni contenido que vulnere derechos. Tampoco se permite automatizar accesos que dañen el servicio o copien el catálogo completo sin permiso.'] },
        { title: 'Correcciones y derechos', paragraphs: ['Si un código, crédito, marca o imagen debe corregirse o retirarse, envía la URL afectada y detalles suficientes para revisar la solicitud. Actualizaremos o retiraremos el material cuando corresponda.'] },
      ],
    },
    contact: {
      eyebrow: '¿HAS VISTO ALGO RARO?', title: 'Cuéntanos qué falla', intro: `¿Forma incorrecta, código roto, nombre confuso o una idea mejor? Escríbenos a ${CONTACT_EMAIL}.`,
      sections: [
        { title: 'Arreglos de miras y producto', paragraphs: ['Manda la URL, el nombre de la mira, lo que falla y una fuente reciente si la tienes. Así podremos comprobarlo rápido.'], links: [{ label: 'Enviar la corrección', url: CONTACT_MAILTO }] },
        { title: 'Qué debes incluir', paragraphs: [`Añade la URL y los detalles necesarios para reproducir el problema. Envíalo a ${CONTACT_EMAIL} y nunca incluyas contraseñas, accesos ni información sensible.`] },
        { title: 'Solicitudes de derechos y privacidad', paragraphs: ['Identifica el material o dato y el resultado que solicitas. Solo usaremos esa información para revisar y responder.'] },
      ],
    },
    updated: 'Última actualización', related: 'Información del sitio', back: 'Ver códigos de mira',
  },
  'pt-BR': {
    about: {
      eyebrow: 'FEITO POR JOGADORES', title: 'Veja a mira antes de levar para o jogo', intro: 'O AimCodes é uma ferramenta independente feita por jogadores. Coloque a mira no mapa, compare e copie o código sem abrir o VALORANT.',
      sections: [
        { title: 'Por que a gente criou o site', paragraphs: ['Um código não mostra quanto espaço a mira ocupa nem se a cor some na parede. O AimCodes coloca cada formato nas mesmas cenas para seus olhos decidirem em condições iguais.'] },
        { title: 'Como uma mira entra no catálogo', paragraphs: ['O site precisa ler o código e desenhar uma mira de verdade. Nas páginas principais, a gente também confere nome e formato para uma mira “de gato” não virar um porquinho.'], bullets: ['Primeiro, o formato do perfil é conferido.', 'Formatos iguais não ficam lotando o catálogo.', 'Trocar a cor muda o código copiado, não só a prévia.', 'Pros mudam de configuração: o nome do jogador é um ponto de partida, não uma promessa.'] },
        { title: 'O que você não vai encontrar aqui', paragraphs: ['Atualizamos os guias quando o jogo, o formato ou uma fonte confiável muda. O AimCodes não oferece trapaças, ferramentas de conta nem nada que conecte ou altere o cliente do jogo.'] },
      ],
    },
    privacy: {
      updatedAt: '2026-12-26',
      eyebrow: 'PRIVACIDADE E COOKIES', title: 'Aviso de privacidade e cookies', intro: 'Este aviso explica o que o AimCodes armazena, quais dados analíticos usamos e o que mudará se anúncios forem ativados.',
      sections: [
        { title: 'Análise neste navegador', paragraphs: [
          'Você pode usar o AimCodes sem criar uma conta. O Google Analytics 4 ajuda a identificar dificuldades por meio de dados de acesso, ações como copiar códigos, origem do tráfego, dispositivo, navegador e localização aproximada.',
          'O Microsoft Clarity registra interações para criar mapas de calor e gravações de sessões. Por padrão, informamos ao Clarity que o armazenamento de cookies de análise e publicidade está desativado.',
          'Sua escolha para o GA4 e o Clarity vale para este navegador. Ao limpar os dados do site, você também apaga essa preferência.',
        ] },
        { title: 'Registros históricos', paragraphs: ['Não vendemos mais pacotes de miras. Podemos manter registros de transações anteriores para atender solicitações e cumprir obrigações de retenção aplicáveis.'] },
        { title: 'Armazenamento local e cookies', paragraphs: ['Seu navegador pode salvar o idioma, as miras recentes, as opções de prévia, o estado do desafio e os quadros táticos. Cookies analíticos podem ser usados quando permitido. Limpar os dados do site remove preferências locais.'] },
        { title: 'Publicidade e consentimento', paragraphs: ['O AimCodes não precisa de cookie de anúncio para oferecer as ferramentas. Se anúncios do Google forem ativados, Google e parceiros poderão usar cookies ou tecnologias semelhantes para entregar, medir e limitar anúncios. No EEE, Reino Unido e Suíça, exibiremos uma mensagem de consentimento certificada pelo Google antes de publicidade personalizada.'] },
        { title: 'Suas escolhas e contato', paragraphs: ['Você pode bloquear ou apagar cookies no navegador. Para correção, dúvida de privacidade ou pedido de remoção, use os canais de contato. O AimCodes não vende informações pessoais.'] },
      ],
    },
    terms: {
      eyebrow: 'TERMOS E CONTEÚDO DE FÃS', title: 'Termos de uso e aviso de conteúdo de fãs', intro: 'Estes termos definem expectativas sobre os códigos e explicam a relação do AimCodes com a Riot Games.',
      sections: [
        { title: 'Projeto independente de fãs', paragraphs: ['O AimCodes é um projeto independente feito por fãs. A Riot Games não endossa, patrocina nem opera este site. VALORANT, Riot Games, marcas e materiais relacionados pertencem aos respectivos titulares.'], links: [{ label: 'Riot Games Legal Jibber Jabber', url: 'https://www.riotgames.com/en/legal' }] },
        { title: 'Uso dos códigos', paragraphs: ['Os códigos são fornecidos para teste pessoal. O perfil pode parecer diferente em outra resolução e configurações ligadas a jogadores podem mudar. Teste no campo de treino antes da partida.'] },
        { title: 'Uso aceitável', paragraphs: ['Não use o AimCodes para distribuir malware, trapaças, clientes não autorizados ou conteúdo que viole direitos. Acesso automatizado que prejudique o serviço ou copie o catálogo inteiro sem permissão também não é permitido.'] },
        { title: 'Correções e direitos', paragraphs: ['Se um código, crédito, marca ou imagem precisar de correção ou remoção, envie a URL e detalhes suficientes. Investigaremos e atualizaremos ou removeremos o material quando apropriado.'] },
      ],
    },
    contact: {
      eyebrow: 'ACHOU ALGO ERRADO?', title: 'Conta para a gente', intro: `Formato errado, código quebrado, nome confuso ou uma ideia melhor? Escreva para ${CONTACT_EMAIL}.`,
      sections: [
        { title: 'Ajustes de mira e produto', paragraphs: ['Mande a URL, o nome da mira, o que deu errado e uma fonte recente se tiver. Assim a gente consegue conferir mais rápido.'], links: [{ label: 'Enviar a correção', url: CONTACT_MAILTO }] },
        { title: 'O que incluir', paragraphs: [`Inclua a URL e detalhes suficientes para reproduzir o problema. Envie para ${CONTACT_EMAIL} e nunca mande senha, acesso da conta ou outros dados sensíveis.`] },
        { title: 'Pedidos de direitos e privacidade', paragraphs: ['Identifique o material ou dado e o resultado solicitado. Usaremos essas informações apenas para analisar e responder.'] },
      ],
    },
    updated: 'Última atualização', related: 'Informações do site', back: 'Ver códigos de mira',
  },
  'zh-CN': {
    about: {
      eyebrow: '玩家做给玩家用', title: '先看清效果，再把准星带进游戏', intro: 'AimCodes 是玩家独立制作的准星工具。不用打开游戏，先放到地图里试、对比，再复制代码。',
      sections: [
        { title: '为什么做这个网站', paragraphs: ['光看一串代码，根本不知道它有多大、会不会融进墙里。AimCodes 把准星放到同一组场景中，让眼睛自己做判断。'] },
        { title: '一款准星怎么进入目录', paragraphs: ['代码先得能被站内读懂，还得确实画得出准星。重点页面还会核对名字和造型，避免名字写着“猫猫”，画出来却像只猪。'], bullets: ['先检查代码格式。', '长得一样的，不反复塞进目录。', '换颜色会改最终代码，不只是网页上变色。', '选手会换设置，所以“职业同款”只当试用起点。'] },
        { title: '这里不会出现什么', paragraphs: ['游戏、代码格式或可靠来源发生变化时，我们会更新对应内容。AimCodes 不提供外挂、账号工具，也不会连接或修改你的游戏客户端。'] },
      ],
    },
    privacy: {
      updatedAt: '2026-12-26',
      eyebrow: '隐私与 COOKIE', title: '隐私与 Cookie 说明', intro: '这里说明 AimCodes 会保存什么、如何使用统计数据，以及未来启用广告后会发生哪些变化。',
      sections: [
        { title: '当前浏览器的访问统计', paragraphs: [
          '使用 AimCodes 无需注册。Google Analytics 4 会汇总页面浏览、复制代码等操作、访问来源、设备和浏览器信息以及大致位置，帮助我们了解玩家在哪些步骤遇到了困难。',
          'Microsoft Clarity 会记录页面交互，用于生成热力图和会话回放。我们默认向 Clarity 发送拒绝存储统计和广告 Cookie 的信号。',
          '你可以同时停用或恢复 GA4 和 Clarity。此选择只对当前浏览器生效，清除站点数据也会清除这项偏好。',
        ] },
        { title: '历史记录', paragraphs: ['本站已停止销售准星包。历史交易记录仅用于处理售后问题及履行适用的数据保留义务。'] },
        { title: '本地存储与 Cookie', paragraphs: ['语言路径、最近浏览的准星、预览选项、挑战状态和战术板内容可能保存在你的浏览器中。在法律允许的情况下，统计工具可能使用 Cookie。清除网站数据即可移除本地偏好。'] },
        { title: '广告与同意管理', paragraphs: ['AimCodes 的核心工具不依赖广告 Cookie。未来若启用 Google 广告，Google 及其合作伙伴可能使用 Cookie 或类似技术来投放、衡量并控制广告频次。对于欧洲经济区、英国和瑞士用户，在使用个性化广告前会展示经 Google 认证的同意管理提示。'] },
        { title: '你的选择与联系', paragraphs: ['你可以在浏览器中阻止或删除 Cookie。如需更正信息、咨询隐私或申请移除内容，请使用联系页面中的官方渠道。AimCodes 不出售个人信息。'] },
      ],
    },
    terms: {
      eyebrow: '使用条款与玩家内容', title: '使用条款与玩家内容说明', intro: '这些说明用于界定代码准确性、合理使用方式，以及 AimCodes 与 Riot Games 的关系。',
      sections: [
        { title: '独立玩家项目', paragraphs: ['AimCodes 是玩家独立制作的非官方项目，Riot Games 不认可、赞助或运营本网站。VALORANT、Riot Games 及相关商标与游戏素材均归各自权利人所有。'], links: [{ label: 'Riot Games 玩家内容政策', url: 'https://www.riotgames.com/en/legal' }] },
        { title: '准星代码的使用', paragraphs: ['代码用于个人试用与设置参考。不同分辨率下显示效果可能不同，带选手名称的设置也可能发生变化。建议先在训练场测试，再带入正式对局。'] },
        { title: '合理使用', paragraphs: ['不得利用 AimCodes 传播恶意软件、外挂、未经授权的游戏客户端或侵犯他人权利的内容；也不得通过自动化请求影响网站可用性，或未经许可完整复制目录。'] },
        { title: '更正与权利申请', paragraphs: ['如需更正或移除代码、署名、商标或图片，请提供对应页面地址与足够的说明。我们会进行核查，并在适当情况下更新或移除相关内容。'] },
      ],
    },
    contact: {
      eyebrow: '发现哪里不对？', title: '来告诉我们', intro: `准星长错了、代码失效、名字看不懂，或者你有更好用的方案，都可以发到 ${CONTACT_EMAIL}。`,
      sections: [
        { title: '准星和产品纠错', paragraphs: ['把页面地址、准星名称、哪里不对，以及方便核对的最新来源发给我们，处理起来会更快。'], links: [{ label: '发邮件反馈', url: CONTACT_MAILTO }] },
        { title: '邮件里带上这些', paragraphs: [`写清页面地址和复现方式，发到 ${CONTACT_EMAIL}。密码、账号凭据和其他敏感信息不要发。`] },
        { title: '权利与隐私申请', paragraphs: ['请说明涉及的内容或数据，以及希望如何处理。相关信息只会用于核查和回复该申请。'] },
      ],
    },
    updated: '最后更新', related: '站点信息', back: '浏览准星代码',
  },
}

const analyticsChoices = {
  en: {
    default: 'This browser uses the default analytics settings.', off: 'Analytics are off in this browser.',
    disable: 'Turn off analytics', restore: 'Restore default settings',
    unavailable: 'This browser blocked access to the saved preference.',
    qa: 'Analytics are off for this test session.',
    requiresScript: 'The preference control needs JavaScript. With JavaScript off, GA4 and Clarity do not run.',
    google: 'How Google uses data', microsoft: 'Microsoft privacy statement',
  },
  es: {
    default: 'Este navegador usa la configuración de analítica predeterminada.', off: 'La analítica está desactivada en este navegador.',
    disable: 'Desactivar analítica', restore: 'Restaurar configuración',
    unavailable: 'El navegador bloqueó el acceso a la preferencia guardada.',
    qa: 'La analítica está desactivada durante esta sesión de prueba.',
    requiresScript: 'Para cambiar esta opción necesitas JavaScript. Con JavaScript desactivado, GA4 y Clarity no se ejecutan.',
    google: 'Cómo usa Google los datos', microsoft: 'Privacidad de Microsoft',
  },
  'pt-BR': {
    default: 'Este navegador usa a configuração padrão de análise.', off: 'A análise está desativada neste navegador.',
    disable: 'Desativar análise', restore: 'Restaurar o padrão',
    unavailable: 'O navegador bloqueou o acesso à preferência salva.',
    qa: 'A análise está desativada nesta sessão de teste.',
    requiresScript: 'O controle de preferência precisa de JavaScript. Com o JavaScript desativado, o GA4 e o Clarity não funcionam.',
    google: 'Como o Google usa os dados', microsoft: 'Privacidade da Microsoft',
  },
  'zh-CN': {
    default: '当前浏览器使用默认统计设置。', off: '当前浏览器已停用统计。',
    disable: '停用访问统计', restore: '恢复默认设置',
    unavailable: '浏览器阻止了对统计偏好的访问。',
    qa: '本次测试会话已停用统计。',
    requiresScript: '更改偏好需要 JavaScript。关闭 JavaScript 后，GA4 和 Clarity 都不会运行。',
    google: 'Google 如何使用数据', microsoft: '微软隐私声明',
  },
  ja: {
    default: 'このブラウザではアクセス解析の初期設定を使用しています。', off: 'このブラウザでのアクセス解析はオフです。',
    disable: 'アクセス解析を止める', restore: '初期設定に戻す',
    unavailable: 'ブラウザが保存済みの設定へのアクセスをブロックしました。',
    qa: 'テスト中はアクセス解析が無効です。',
    requiresScript: '設定の変更にはJavaScriptが必要です。JavaScriptがオフの場合、GA4とClarityは動作しません。',
    google: 'Googleによるデータの利用', microsoft: 'Microsoftのプライバシー声明',
  },
}

const methods = {
  en: {
    title: 'How we compare two shapes',
    steps: [
      'We read the primary profile from each code and draw it at 1×. We count each pixel touched inside a centered square once, even where lines overlap. Outlines and translucent marks count because they can still change the background.',
      'Try TenZ and Demon1. In a 6×6 square, the open cross touches 8 of 36 pixels and the outlined dot touches 16. At 12×12 the cross touches 32 of 144 and the dot still touches 16. The extra space brings the arms into view.',
      'The box is a reference for comparing layouts. It does not measure aim or model an in-game target. Check the color against a light wall and a dark corner at your usual resolution.',
    ],
    credits: 'Where the profiles come from',
    sources: 'We design original variants by changing line length, spacing, outlines and dots. For a profile from another source, the detail page links to the record we used. A player name refers to a dated example. We cannot verify every profile in every game update.',
    compare: 'Try this comparison', contact: 'Report a mismatch',
  },
  es: {
    title: 'Cómo comparamos dos miras',
    steps: [
      'Leemos el perfil principal de cada código y lo dibujamos a 1×. Cada píxel marcado dentro de un cuadrado central cuenta una sola vez, aunque se crucen las líneas. Incluimos los contornos y trazos semitransparentes porque cambian el fondo visible.',
      'Prueba TenZ y Demon1. En un cuadrado de 6×6, la cruz abierta toca 8 de 36 píxeles y el punto con contorno toca 16. En uno de 12×12, los brazos de la cruz entran en el cuadro y la cifra sube a 32 de 144. El punto sigue en 16.',
      'El cuadrado sirve para comparar diseños. No mide la puntería ni reproduce un objetivo del juego. Comprueba el color sobre una pared clara y en una esquina oscura con tu resolución habitual.',
    ],
    credits: 'De dónde salen los perfiles',
    sources: 'Creamos variantes propias al ajustar la longitud, la separación, los contornos y los puntos. Si usamos una fuente externa, enlazamos al registro desde la ficha. Los perfiles de jugadores corresponden a una fecha concreta. No podemos probar cada perfil en todas las versiones del juego.',
    compare: 'Probar esta comparación', contact: 'Avisar de una diferencia',
  },
  'pt-BR': {
    title: 'Como comparamos duas miras',
    steps: [
      'Lemos o perfil principal de cada código e desenhamos a mira em 1×. Cada pixel marcado dentro do quadrado central conta uma vez, mesmo se houver sobreposição. Contornos e traços semitransparentes entram na conta porque alteram o fundo visível.',
      'Teste TenZ e Demon1. No quadrado de 6×6, a cruz aberta toca 8 dos 36 pixels e o ponto com contorno toca 16. Em 12×12, os braços da cruz entram no quadrado e a contagem sobe para 32 dos 144 pixels. O ponto continua em 16.',
      'O quadrado serve de referência para comparar formatos. Ele não mede a precisão nem simula um alvo do jogo. Confira a cor em uma parede clara e em um canto escuro na resolução que você usa.',
    ],
    credits: 'De onde vêm os perfis',
    sources: 'Criamos variações próprias ajustando comprimento, espaçamento, contornos e pontos. Quando usamos uma fonte externa, a página da mira traz o link para o registro. Perfis de jogadores correspondem a uma data específica. Não conseguimos testar cada um em toda atualização do jogo.',
    compare: 'Testar esta comparação', contact: 'Informar uma diferença',
  },
  'zh-CN': {
    title: '我们怎么比较两款准星',
    steps: [
      '我们读取每段代码的主准星设置，按 1 倍比例画出图形，再数中心方框里有笔画的像素。线条重叠只算一次。描边和半透明线条也会改变背景的观感，所以同样计入。',
      '以 TenZ 和 Demon1 为例。在 6×6 的方框中，空心十字占了 36 格里的 8 格，带描边的圆点占 16 格。换成 12×12 的方框，十字的四条线都进了框，占到 144 格里的 32 格，圆点仍然占 16 格。',
      '这个方框只用来比较造型。它不模拟游戏里的目标大小，也不能预测命中率。选好造型后，建议用平时的分辨率，在亮墙和暗角各看一次颜色。',
    ],
    credits: '准星代码从哪里来',
    sources: 'AimCodes 会调整线长、间距、描边和中心点，制作原创造型。引用外部配置时，我们在详情页附上来源。选手署名对应有日期的记录，当前设置可能已经变化。我们无法在游戏的每次更新中逐条实测。',
    compare: '试试这组对比', contact: '反馈显示差异',
  },
  ja: {
    title: '2つの形を比べる方法',
    steps: [
      'コードからプライマリの設定を読み取り、等倍で描画します。中央の枠内で線や点が重なったピクセルは1回だけ数えます。輪郭や半透明の線も背景の見え方を変えるため、集計に含めます。',
      'TenZとDemon1を比べてみましょう。6×6の枠では、中央が開いた十字は36マスのうち8マス、輪郭付きのドットは16マスにかかります。12×12に広げると十字の線が枠に入り、144マスのうち32マスに増えます。ドットは16マスのままです。',
      '枠は形を比べるための目安です。ゲーム内の的の大きさを再現したり、命中率を測ったりするものではありません。普段の解像度で、明るい壁と暗い隅の両方で色を確認してください。',
    ],
    credits: 'コードの出典',
    sources: 'AimCodesでは線の長さや間隔、輪郭、中心ドットを調整して独自の形を作ります。外部の設定を使う場合は、詳細ページに出典を掲載します。選手名の付いた設定は記録日のものです。すべてのコードをアップデートごとにゲーム内で試すことはできません。',
    compare: 'この組み合わせを試す', contact: '違いを報告する',
  },
}

export function trustCopy(locale, pageKey) {
  const localized = locale === 'ja'
    ? { ...japaneseTrust, updated: '最終更新', related: 'サイト情報', back: 'クロスヘアコードを見る' }
    : content[locale] || content.en
  const page = localized[pageKey] || localized.about
  const sections = [...page.sections]
  if (pageKey === 'privacy') {
    const choice = analyticsChoices[locale] || analyticsChoices.en
    const path = routePath(locale, { type: 'trust', pageKey })
    sections[0] = {
      ...sections[0],
      analytics: {
        ...choice,
        disableUrl: path + '?analytics_optout=1#analytics-choice',
        restoreUrl: path + '?analytics_optin=1#analytics-choice',
      },
      links: [
        { label: choice.google, url: 'https://policies.google.com/technologies/partner-sites' },
        { label: choice.microsoft, url: 'https://privacy.microsoft.com/privacystatement' },
      ],
    }
  }
  if (pageKey === 'about') {
    const method = methods[locale] || methods.en
    sections.splice(1, 0,
      { title: method.title, paragraphs: method.steps, links: [
        { label: method.compare, url: routePath(locale, { type: 'tool', toolKey: 'comparison' }) + '#a=tenz&b=demon1' },
      ] },
      { title: method.credits, paragraphs: [method.sources], links: [
        { label: method.contact, url: routePath(locale, { type: 'trust', pageKey: 'contact' }) },
      ] },
    )
  }
  return { ...page, sections, updated: localized.updated, related: localized.related, back: localized.back,
    updatedAt: page.updatedAt || (pageKey === 'about' ? '2026-12-15' : TRUST_UPDATED_AT) }
}
