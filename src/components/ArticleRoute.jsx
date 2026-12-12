import { lazy } from 'react'

const GuideArticle = lazy(() => import('./SeoArticlePage.jsx'))
const agentPages = {
  yoru: lazy(() => import('./YoruAgentPage.jsx')),
  sova: lazy(() => import('./SovaAgentPage.jsx')),
  iso: lazy(() => import('./IsoAgentPage.jsx')),
  waylay: lazy(() => import('./WaylayAgentPage.jsx')),
  astra: lazy(() => import('./AstraAgentPage.jsx')),
  cypher: lazy(() => import('./CypherAgentPage.jsx')),
  miks: lazy(() => import('./MiksAgentPage.jsx')),
  harbor: lazy(() => import('./HarborAgentPage.jsx')),
  deadlock: lazy(() => import('./DeadlockAgentPage.jsx')),
  veto: lazy(() => import('./VetoAgentPage.jsx')),
  vyse: lazy(() => import('./VyseAgentPage.jsx')),
  killjoy: lazy(() => import('./KilljoyAgentPage.jsx')),
  clove: lazy(() => import('./CloveAgentPage.jsx')),
  fade: lazy(() => import('./FadeAgentPage.jsx')),
  tejo: lazy(() => import('./TejoAgentPage.jsx')),
  gekko: lazy(() => import('./GekkoAgentPage.jsx')),
  kayo: lazy(() => import('./KayoAgentPage.jsx')),
  skye: lazy(() => import('./SkyeAgentPage.jsx')),
  breach: lazy(() => import('./BreachAgentPage.jsx')),
  neon: lazy(() => import('./NeonAgentPage.jsx')),
  reyna: lazy(() => import('./ReynaAgentPage.jsx')),
  jett: lazy(() => import('./JettAgentPage.jsx')),
  raze: lazy(() => import('./RazeAgentPage.jsx')),
  chamber: lazy(() => import('./ChamberAgentPage.jsx')),
  brimstone: lazy(() => import('./BrimstoneAgentPage.jsx')),
  omen: lazy(() => import('./OmenAgentPage.jsx')),
  viper: lazy(() => import('./ViperAgentPage.jsx')),
  phoenix: lazy(() => import('./PhoenixAgentPage.jsx')),
  sage: lazy(() => import('./SageAgentPage.jsx')),
  hush: lazy(() => import('./HushAgentPage.jsx')),
}

// Agent pages have their own data. Don't fetch the guide and collection libraries first.
export default function ArticleRoute(props) {
  const Page = agentPages[props.articleKey] || GuideArticle
  return <Page {...props} />
}
