import { agentDirectory as publishedAgents, agentName as agentDirectoryName } from './agentDirectory.js'
import { playbookAgents } from './playbookAgents.js'
import { JETT_IMAGE, jettArticleCopy } from '../seo/jettContent.js'
import { JETT_CROSSHAIR } from './jettCrosshair.js'
import { RAZE_CROSSHAIR } from './razeCrosshair.js'
import { PHOENIX_IMAGE, phoenixArticleCopy } from '../seo/phoenixContent.js'
import { PHOENIX_CROSSHAIR } from './phoenixCrosshair.js'
import { YORU_CROSSHAIR } from './yoruCrosshair.js'
import { NEON_CROSSHAIR } from './neonCrosshair.js'
import { REYNA_CROSSHAIR } from './reynaCrosshair.js'
import { ISO_CROSSHAIR } from './isoCrosshair.js'
import { WAYLAY_CROSSHAIR } from './waylayCrosshair.js'
import { SOVA_CROSSHAIR } from './sovaCrosshair.js'
import { BREACH_CROSSHAIR } from './breachCrosshair.js'
import { SKYE_CROSSHAIR } from './skyeCrosshair.js'
import { KAYO_CROSSHAIR } from './kayoCrosshair.js'
import { FADE_CROSSHAIR } from './fadeCrosshair.js'
import { GEKKO_CROSSHAIR } from './gekkoCrosshair.js'
import { TEJO_CROSSHAIR } from './tejoCrosshair.js'
import { ASTRA_CROSSHAIR } from './astraCrosshair.js'
import { VIPER_CROSSHAIR } from './viperCrosshair.js'
import { BRIMSTONE_CROSSHAIR } from './brimstoneCrosshair.js'
import { OMEN_IMAGE, omenArticleCopy } from '../seo/omenContent.js'
import { OMEN_CROSSHAIR } from './omenCrosshair.js'
import { HARBOR_CROSSHAIR } from './harborCrosshair.js'
import { CLOVE_CROSSHAIR } from './cloveCrosshair.js'
import { MIKS_CROSSHAIR } from './miksCrosshair.js'
import { KILLJOY_CROSSHAIR } from './killjoyCrosshair.js'
import { CYPHER_CROSSHAIR } from './cypherCrosshair.js'
import { SAGE_IMAGE, sageArticleCopy } from '../seo/sageContent.js'
import { SAGE_CROSSHAIR } from './sageCrosshair.js'
import { CHAMBER_CROSSHAIR } from './chamberCrosshair.js'
import { DEADLOCK_CROSSHAIR } from './deadlockCrosshair.js'
import { VYSE_CROSSHAIR } from './vyseCrosshair.js'
import { VETO_CROSSHAIR } from './vetoCrosshair.js'
import { HUSH_IMAGE, hushArticleCopy } from '../seo/hushContent.js'
import { HUSH_CROSSHAIR } from './hushCrosshair.js'

// Only the five switchable portraits need article text and ability icons.
// Cards in the full roster share the published names, portraits and themes.
const themes = {
  jett: JETT_CROSSHAIR,
  raze: RAZE_CROSSHAIR,
  phoenix: PHOENIX_CROSSHAIR,
  yoru: YORU_CROSSHAIR,
  neon: NEON_CROSSHAIR,
  reyna: REYNA_CROSSHAIR,
  iso: ISO_CROSSHAIR,
  waylay: WAYLAY_CROSSHAIR,
  sova: SOVA_CROSSHAIR,
  breach: BREACH_CROSSHAIR,
  skye: SKYE_CROSSHAIR,
  kayo: KAYO_CROSSHAIR,
  fade: FADE_CROSSHAIR,
  gekko: GEKKO_CROSSHAIR,
  tejo: TEJO_CROSSHAIR,
  astra: ASTRA_CROSSHAIR,
  viper: VIPER_CROSSHAIR,
  brimstone: BRIMSTONE_CROSSHAIR,
  omen: OMEN_CROSSHAIR,
  harbor: HARBOR_CROSSHAIR,
  clove: CLOVE_CROSSHAIR,
  miks: MIKS_CROSSHAIR,
  killjoy: KILLJOY_CROSSHAIR,
  cypher: CYPHER_CROSSHAIR,
  sage: SAGE_CROSSHAIR,
  chamber: CHAMBER_CROSSHAIR,
  deadlock: DEADLOCK_CROSSHAIR,
  vyse: VYSE_CROSSHAIR,
  veto: VETO_CROSSHAIR,
  hush: HUSH_CROSSHAIR,
}

export { agentDirectoryName }
export const agentDirectory = Object.freeze(publishedAgents.map(agent => Object.freeze({
  ...agent,
  portrait: agent.image,
  crosshair: themes[agent.id],
})))

export const spotlightAgents = Object.freeze([
  { id: 'jett', image: JETT_IMAGE, copy: jettArticleCopy },
  { id: 'sage', image: SAGE_IMAGE, copy: sageArticleCopy },
  { id: 'omen', image: OMEN_IMAGE, copy: omenArticleCopy },
  { id: 'phoenix', image: PHOENIX_IMAGE, copy: phoenixArticleCopy },
  { id: 'hush', image: HUSH_IMAGE, copy: hushArticleCopy },
].map(spotlight => Object.freeze({
  ...agentDirectory.find(agent => agent.id === spotlight.id),
  ...spotlight,
  asset: playbookAgents.find(agent => agent.id === spotlight.id)?.asset || spotlight.image,
})))

export function filterAgents(query, role, locale) {
  const term = query.trim().normalize('NFKC').toLocaleLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
  return agentDirectory.filter(agent => {
    const names = [agent.id, agent.name, agentDirectoryName(agent, locale), ...Object.values(agent.names)]
      .join(' ').normalize('NFKC').toLocaleLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
    return (role === 'all' || agent.role === role) && (!term || names.includes(term))
  })
}
