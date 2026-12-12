import { QA_STORAGE_KEY, trackClarityEvent } from './clarity.js'

export const GA_MEASUREMENT_ID = 'G-2VMCECN5S6'

const LIVE_HOSTS = new Set(['aimcodes.com', 'www.aimcodes.com'])
const ANALYTICS_EXCLUSION_STORAGE_KEY = 'aimcodes-analytics-excluded-v1'
const MAX_PARAMETER_LENGTH = 100
const PARAMETER_LENGTH_OVERRIDES = {
  page_location: 1000,
  page_referrer: 420,
  page_title: 300,
}
const AI_REFERRAL_PROVIDERS = Object.freeze([
  Object.freeze({ provider: 'chatgpt', hosts: Object.freeze(['chatgpt.com', 'chat.openai.com']) }),
  Object.freeze({ provider: 'perplexity', hosts: Object.freeze(['perplexity.ai']) }),
  Object.freeze({ provider: 'claude', hosts: Object.freeze(['claude.ai']) }),
  Object.freeze({ provider: 'gemini', hosts: Object.freeze(['gemini.google.com']) }),
  Object.freeze({ provider: 'copilot', hosts: Object.freeze(['copilot.microsoft.com', 'copilot.com', 'bing.com/chat']) }),
  Object.freeze({ provider: 'meta_ai', hosts: Object.freeze(['meta.ai']) }),
])

let analyticsContext = {}
let lastPageView = ''
let lastAiReferralView = ''

function hasWindow() {
  return typeof window !== 'undefined' && typeof document !== 'undefined'
}

function debugModeEnabled() {
  if (!hasWindow()) return false
  return new URLSearchParams(window.location.search).get('ga_debug') === '1'
}

function qaModeEnabled() {
  if (!hasWindow()) return false
  const params = new URLSearchParams(window.location.search)
  const qa = params.get('qa') === '1'
  try {
    if (qa) window.sessionStorage.setItem(QA_STORAGE_KEY, '1')
    if (params.get('qa') === '0') window.sessionStorage.removeItem(QA_STORAGE_KEY)
    return qa || window.sessionStorage.getItem(QA_STORAGE_KEY) === '1'
  } catch {
    return qa
  }
}

function analyticsExclusionEnabled() {
  if (!hasWindow()) return false
  const parameters = new URLSearchParams(window.location.search)
  try {
    if (parameters.get('analytics_optout') === '1') localStorage.setItem(ANALYTICS_EXCLUSION_STORAGE_KEY, '1')
    if (parameters.get('analytics_optin') === '1') localStorage.removeItem(ANALYTICS_EXCLUSION_STORAGE_KEY)
    return localStorage.getItem(ANALYTICS_EXCLUSION_STORAGE_KEY) === '1'
  } catch {
    return parameters.get('analytics_optout') === '1'
  }
}

function analyticsEnabled() {
  if (!hasWindow()) return false
  if (qaModeEnabled()) return false
  if (analyticsExclusionEnabled()) return false
  return LIVE_HOSTS.has(window.location.hostname.toLowerCase()) || debugModeEnabled()
}

if (hasWindow() && qaModeEnabled()) window.__aimcodesQaMode = true

function sanitizeValue(value, key) {
  if (typeof value === 'string') return value.slice(0, PARAMETER_LENGTH_OVERRIDES[key] || MAX_PARAMETER_LENGTH)
  if (typeof value === 'number') return Number.isFinite(value) ? value : undefined
  if (typeof value === 'boolean') return value
  return undefined
}

function sanitizeParameters(parameters = {}) {
  return Object.fromEntries(
    Object.entries(parameters)
      .map(([key, value]) => [key, sanitizeValue(value, key)])
      .filter(([, value]) => value !== undefined),
  )
}

function ensureGoogleTag() {
  window.dataLayer = window.dataLayer || []
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments)
  }

  if (!document.querySelector(`script[data-aimcodes-ga="${GA_MEASUREMENT_ID}"]`)) {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
    script.dataset.aimcodesGa = GA_MEASUREMENT_ID
    document.head.appendChild(script)
  }
}

export function initializeAnalytics() {
  if (!analyticsEnabled()) {
    if (hasWindow() && qaModeEnabled()) window.__aimcodesQaMode = true
    return false
  }
  if (window.__aimcodesGaInitialized) return true

  ensureGoogleTag()
  window.gtag('js', new Date())
  window.gtag('config', GA_MEASUREMENT_ID, {
    send_page_view: false,
    debug_mode: debugModeEnabled(),
  })
  window.__aimcodesGaInitialized = true
  window.__aimcodesGa = {
    measurementId: GA_MEASUREMENT_ID,
    enabled: true,
    debug: debugModeEnabled(),
  }
  return true
}

export function setAnalyticsContext(nextContext = {}) {
  analyticsContext = {
    ...analyticsContext,
    ...sanitizeParameters(nextContext),
  }
}

export function trackEvent(eventName, parameters = {}) {
  if (!/^[a-z][a-z0-9_]{0,39}$/.test(eventName)) return false
  trackClarityEvent(eventName, { ...analyticsContext, ...parameters })
  if (!initializeAnalytics()) return false

  const eventParameters = sanitizeParameters({
    ...analyticsContext,
    ...parameters,
  })
  window.gtag('event', eventName, eventParameters)

  if (debugModeEnabled()) {
    window.__aimcodesGaDebugEvents = window.__aimcodesGaDebugEvents || []
    window.__aimcodesGaDebugEvents.push({ event: eventName, parameters: eventParameters })
  }
  return true
}

function readGoogleTagValue(field) {
  return new Promise((resolve) => {
    if (!initializeAnalytics()) return resolve('')
    let settled = false
    const finish = (value = '') => {
      if (settled) return
      settled = true
      resolve(String(value || '').slice(0, 100))
    }
    window.gtag('get', GA_MEASUREMENT_ID, field, finish)
    window.setTimeout(() => finish(''), 600)
  })
}

export async function getAnalyticsPurchaseContext() {
  const [clientId, sessionId] = await Promise.all([
    readGoogleTagValue('client_id'),
    readGoogleTagValue('session_id'),
  ])
  return { clientId, sessionId }
}

export function trackShareSuccess({
  method,
  contentType,
  itemId,
  interactionSource,
  ...parameters
}) {
  if (typeof method !== 'string' || !method || typeof contentType !== 'string' || !contentType) return false

  return trackEvent('share', {
    ...parameters,
    method,
    content_type: contentType,
    ...(itemId ? { item_id: itemId } : {}),
    ...(interactionSource ? { interaction_source: interactionSource } : {}),
  })
}

function referralHost(value) {
  const normalized = String(value || '').trim().toLowerCase()
  if (!normalized) return ''
  try {
    return new URL(normalized.includes('://') ? normalized : `https://${normalized}`).hostname.replace(/^www\./, '')
  } catch {
    return normalized.replace(/^www\./, '').split('/')[0]
  }
}

export function detectAiReferral(locationLike = window.location, referrer = document.referrer) {
  const parameters = new URLSearchParams(locationLike.search || '')
  const taggedHost = referralHost(parameters.get('utm_source'))
  const documentHost = referralHost(referrer)
  const matched = AI_REFERRAL_PROVIDERS.find(({ hosts }) => hosts.some((host) => taggedHost === host || documentHost === host || documentHost.endsWith(`.${host}`)))
  if (!matched) return null
  return {
    provider: matched.provider,
    host: documentHost || taggedHost,
  }
}

function trackAiReferralLanding(viewName) {
  if (lastAiReferralView === viewName) return false
  const referral = detectAiReferral()
  if (!referral) return false
  const tracked = trackEvent('ai_referral_landing', {
    ai_provider: referral.provider,
    referring_host: referral.host,
    landing_path: window.location.pathname,
  })
  if (tracked) lastAiReferralView = viewName
  return tracked
}

export function trackPageView(viewName, pageTitle) {
  if (!hasWindow() || lastPageView === viewName) return false

  const virtualLocation = new URL(window.location.href)
  virtualLocation.hash = ''
  const tracked = trackEvent('page_view', {
    page_title: pageTitle,
    page_location: virtualLocation.href,
    app_view: viewName,
  })
  if (tracked) {
    lastPageView = viewName
    trackAiReferralLanding(viewName)
  }
  return tracked
}
