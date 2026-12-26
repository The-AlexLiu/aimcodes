import { lazy, useCallback, useEffect, useEffectEvent, useMemo, useRef, useState } from 'react'
import LazySection from './components/LazySection.jsx'
import MapContrast, { ProfileContrast } from './components/MapContrast.jsx'
import CodeDialog from './components/CodeDialog.jsx'
import CatalogSearch from './components/CatalogSearch.jsx'
import CrosshairCollectionSection from './components/CrosshairCollectionSection.jsx'
import CrosshairPreviewWorkspace from './components/CrosshairPreviewWorkspace.jsx'
import Icon from './components/Icon.jsx'
import SeoPageIntro, { CatalogHelp } from './components/SeoPageIntro.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import { isAdEligibleRoute } from './config/adPolicy.js'
import { catalogCrosshairs } from './data/catalogManifest.js'
import { filters } from './data/crosshairs.js'
import { crosshairColorPresets, previewBackgroundOptions as backgroundOptions } from './data/previewOptions.js'
import { createTranslator, languages } from './i18n/translations.js'
import { useCrosshairCatalog } from './hooks/useCrosshairCatalog.js'
import { pageSlug, seoCopy } from './seo/content.js'
import { localizedRoutePath, parseSeoRoute, routePath } from './seo/routes.js'
import { updateCrosshairColor } from './utils/crosshairCode.js'
import { setAnalyticsContext, trackEvent, trackPageView, trackShareSuccess } from './utils/analytics.js'
import { createCrosshairShareUrl, isSharedCrosshairEntry, readSharedPreviewOptions } from './utils/shareLinks.js'
import { canShareData, copyText, isWeChatBrowser, shareData } from './utils/share.js'
import { readFinderEntry, readFinderEntryPageType } from './utils/finderNudge.js'

const RECENT_STORAGE_KEY = 'aimcodes-recent-v1'
const CATALOG_SESSION_KEY = 'aimcodes-catalog-session-v1'
const CATALOG_PAGE_SIZE = 48
const MAIN_PREVIEW_SCALE = 2.25

const CrosshairShareDialog = lazy(() => import('./components/CrosshairShareDialog.jsx'))
const CrosshairFinder = lazy(() => import('./components/CrosshairFinder.jsx'))
const CrosshairSeoDetails = lazy(() => import('./components/CrosshairSeoDetails.jsx'))
const CrosshairToolsPage = lazy(() => import('./components/CrosshairToolsPage.jsx'))
const ValorantPlaybookPage = lazy(() => import('./components/ValorantPlaybookPage.jsx'))
const AgentsCollectionPage = lazy(() => import('./components/AgentsCollectionPage.jsx'))
const HomeResourceDirectory = lazy(() => import('./components/HomeResourceDirectory.jsx'))
const ImportGuide = lazy(() => import('./components/ImportGuide.jsx'))
const LazyArticleRoute = lazy(() => import('./components/ArticleRoute.jsx'))
const LazyCollectionIntro = lazy(() => import('./components/SeoCollectionIntro.jsx'))
const SeoCollectionDetails = lazy(() => import('./components/SeoCollectionDetails.jsx'))
const FootprintComparison = lazy(() => import('./components/FootprintComparison.jsx'))
const PublisherValueSection = lazy(() => import('./components/PublisherValueSection.jsx'))
const TrustPage = lazy(() => import('./components/TrustPage.jsx'))
const FreeCrosshairNextStep = lazy(() => import('./components/FreeCrosshairNextStep.jsx'))

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)]
}

function readStoredValue(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || 'null')
    return value ?? fallback
  } catch {
    return fallback
  }
}

function readCatalogSession() {
  try {
    return JSON.parse(sessionStorage.getItem(CATALOG_SESSION_KEY) || '{}')
  } catch {
    return {}
  }
}

function writeCatalogSession(value) {
  try {
    sessionStorage.setItem(CATALOG_SESSION_KEY, JSON.stringify(value))
  } catch {
    // Browsing and copying still work when session storage is unavailable.
  }
}

function readSharedColorOverride(colorKey, routeType, crosshairId) {
  if (routeType !== 'crosshair') return {}
  const color = crosshairColorPresets.find((option) => option.key === colorKey)
  const crosshair = catalogCrosshairs.find((item) => item.id === crosshairId)
  if (!color || !crosshair) return {}

  try {
    return { [crosshair.id]: updateCrosshairColor(crosshair.code, { preset: color.preset }) }
  } catch {
    return {}
  }
}

function RouteLoading({ label }) {
  return (
    <section className="route-loading" aria-busy="true" aria-label={label}>
      <p className="route-loading__message" role="status">{label}</p>
      <span className="route-loading__line is-title" />
      <span className="route-loading__line" />
      <span className="route-loading__panel" />
    </section>
  )
}

export default function App({ CollectionIntro = LazyCollectionIntro, ArticlePage = LazyArticleRoute, entryState, staticNodes }) {
  const initialParams = useMemo(() => new URLSearchParams(window.location.search), [])
  const route = useMemo(() => parseSeoRoute(window.location.pathname), [])
  const catalogSession = useMemo(() => route.type === 'catalog' ? readCatalogSession() : {}, [route.type])
  const [language] = useState(route.locale)
  const weChatBrowser = useMemo(() => isWeChatBrowser(), [])
  const [recentIds, setRecentIds] = useState(() => readStoredValue(RECENT_STORAGE_KEY, []))
  const [selectedId, setSelectedId] = useState(() => route.crosshairId || catalogCrosshairs[0].id)
  const [query, setQuery] = useState(() => catalogSession.query || '')
  const [activeFilter, setActiveFilter] = useState(() => filters.includes(catalogSession.activeFilter) ? catalogSession.activeFilter : 'all')
  const [catalogSort, setCatalogSort] = useState(() => catalogSession.catalogSort || 'recommended')
  const [catalogLimit, setCatalogLimit] = useState(() => Math.max(CATALOG_PAGE_SIZE, Number(catalogSession.catalogLimit) || CATALOG_PAGE_SIZE))
  const [background, setBackground] = useState(() => readSharedPreviewOptions(initialParams).background)
  const [colorOverrides, setColorOverrides] = useState(() => readSharedColorOverride(readSharedPreviewOptions(initialParams).colorKey, route.type, route.crosshairId))
  const [toast, setToast] = useState(null)
  const [copyFeedback, setCopyFeedback] = useState(null)
  // Recolored variants share the original catalog ID. Only acknowledge the
  // version actually copied, including when the player switches back quickly.
  const copiedId = copyFeedback?.key
  const [crosshairShareStatus, setCrosshairShareStatus] = useState('idle')
  const [showCrosshairShareDialog, setShowCrosshairShareDialog] = useState(false)
  const [showInstructions, setShowInstructions] = useState(false)
  const [showPreviewSettings, setShowPreviewSettings] = useState(() => route.type === 'crosshair' && !window.matchMedia('(max-width: 680px)').matches)
  const [finderFocus, setFinderFocus] = useState(false)
  const [codeDialogItem, setCodeDialogItem] = useState(null)
  const toastTimer = useRef(null)
  const copiedTimer = useRef(null)
  const crosshairShareTimer = useRef(null)
  const searchAnalyticsTimer = useRef(null)
  const t = useMemo(() => createTranslator(language), [language])
  const pageLoading = { fallback: <RouteLoading label={t('loading.route')} />, staticNodes }
  const currentLanguage = languages.find((item) => item.code === language) || languages[0]
  const showFinder = route.type === 'finder'
  const finderEntry = useMemo(() => showFinder ? readFinderEntry() : 'direct', [showFinder])
  const currentView = route.type
  const sharedCrosshairEntry = isSharedCrosshairEntry(initialParams, route.type)
  const activeBackground = backgroundOptions.find((option) => option.value === background) || backgroundOptions[0]
  const activeBackgroundName = t(`maps.${activeBackground.value}`)
  const {
    allCrosshairs,
    allSourceCrosshairs,
    visibleCrosshairs,
    displayedCrosshairs,
    selected,
    selectedCodeColorKey,
  } = useCrosshairCatalog({
    language,
    t,
    route,
    selectedId,
    query,
    activeFilter,
    catalogSort,
    catalogLimit,
    recentIds,
    colorOverrides,
  })

  const activeCodeDialogItem = codeDialogItem
    ? { ...(allCrosshairs.find((item) => item.id === codeDialogItem.id) || {}), ...codeDialogItem }
    : null

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentIds))
    } catch {
      // The current list still works in memory when storage is blocked or full.
    }
  }, [recentIds])

  useEffect(() => {
    if (route.type !== 'catalog') return
    const current = readCatalogSession()
    writeCatalogSession({ ...current, query, activeFilter, catalogSort, catalogLimit })
  }, [activeFilter, catalogLimit, catalogSort, query, route.type])

  useEffect(() => {
    if (route.type !== 'catalog' || !catalogSession.restore || !catalogSession.scrollY) return
    const timer = window.setTimeout(() => {
      window.scrollTo(0, catalogSession.scrollY)
      writeCatalogSession({ ...catalogSession, restore: false })
    }, 0)
    return () => window.clearTimeout(timer)
  }, [catalogSession, route.type])

  useEffect(() => {
    if (route.type !== 'players') return
    window.location.replace(routePath(language, { type: 'catalog' }))
  }, [language, route.type])

  useEffect(() => {
    setAnalyticsContext({
      app_language: language,
      app_view: currentView,
      page_type: route.type,
      page_slug: pageSlug(route),
      crosshair_id: route.crosshairId || '',
      shared_entry: sharedCrosshairEntry,
      finder_entry: finderEntry,
    })
    trackPageView(window.location.pathname, document.title)
  }, [currentView, finderEntry, language, route, sharedCrosshairEntry])

  useEffect(() => {
    if (!sharedCrosshairEntry || !route.crosshairId) return
    trackEvent('share_landing', {
      content_type: 'crosshair',
      item_id: route.crosshairId,
      shared_color: initialParams.get('color') || 'original',
      shared_map: initialParams.get('mapa') || 'ascent',
    })
  }, [initialParams, route.crosshairId, sharedCrosshairEntry])

  useEffect(() => {
    if (searchAnalyticsTimer.current) window.clearTimeout(searchAnalyticsTimer.current)
    const normalizedQuery = query.trim()
    if (route.type !== 'catalog' || normalizedQuery.length < 2) return undefined

    searchAnalyticsTimer.current = window.setTimeout(() => {
      trackEvent('search_used', {
        query_length: normalizedQuery.length,
        results_count: visibleCrosshairs.length,
        has_results: visibleCrosshairs.length > 0,
      })

    }, 700)

    return () => {
      if (searchAnalyticsTimer.current) window.clearTimeout(searchAnalyticsTimer.current)
    }
  }, [query, route.type, visibleCrosshairs.length])

  useEffect(() => {
    if (selected.id === selectedId) return undefined
    const frame = window.requestAnimationFrame(() => setSelectedId(selected.id))
    return () => window.cancelAnimationFrame(frame)
  }, [selected.id, selectedId])

  const notify = (message, type = 'success') => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    setToast({ message, type })
    toastTimer.current = window.setTimeout(() => setToast(null), 2400)
  }

  const ContrastPanel = route.type === 'home' ? MapContrast : ProfileContrast
  const selectedCopyId = copyFeedback?.code === selected.code ? selected.id : null

  const reportCopy = (item, source, remaining = 1800, feedbackKey) => {
    trackEvent('crosshair_code_copy', {
      crosshair_id: item.id,
      crosshair_name: item.shortName,
      crosshair_category: item.category,
      interaction_source: source,
    })
    if (remaining <= 0) return
    const original = allSourceCrosshairs.find(profile => profile.id === item.id)
    const variant = original && original.code !== item.code
    setCopyFeedback({ key: feedbackKey ?? (variant ? null : item.id), code: item.code })
    if (copiedTimer.current) window.clearTimeout(copiedTimer.current)
    copiedTimer.current = window.setTimeout(() => setCopyFeedback(null), remaining)
    notify(t('toast.copied', { name: item.shortName }))
  }

  // Consume each early clipboard result once, even in Strict Mode. Never write twice.
  const finishEntryCopy = useEffectEvent(({ id, time }, success) => {
    const item = allSourceCrosshairs.find(item => item.id === id)
    if (!item) return
    if (success) reportCopy(item, 'catalog_card', 1800 - (Date.now() - time))
    else if (!entryState.codes.has(id)) setCodeDialogItem(item)
  })

  useEffect(() => {
    for (const copy of entryState?.copies.splice(0) || []) {
      copy.result.then(success => finishEntryCopy(copy, success))
    }
  }, [entryState])

  const copyCrosshair = async (item, options = {}) => {
    let copied = false
    try {
      await copyText(item.code)
      reportCopy(item, options.interactionSource || 'explore_preview', 1800, options.feedbackKey)
      copied = true
    } catch {
      setCodeDialogItem(item)
      notify(t('toast.copyBlocked'), 'error')
    }
    if (!options.keepDialogOpen && options.closeDialog) setCodeDialogItem(null)
    return copied
  }

  const crosshairShareData = () => {
    const shareUrl = createCrosshairShareUrl({
      origin: window.location.origin,
      locale: language,
      crosshairId: selected.id,
      background,
      colorKey: selectedCodeColorKey,
    })
    return {
      shareUrl,
      nativeData: {
        url: shareUrl,
      },
    }
  }

  const openCrosshairShare = (event) => {
    // WebKit leaves mouse focus on the previous control. Restore the actual opener on close.
    event.currentTarget.focus({ preventScroll: true })
    setCrosshairShareStatus('idle')
    setShowCrosshairShareDialog(true)
    trackEvent('share_sheet_open', {
      content_type: 'crosshair',
      item_id: selected.id,
      interaction_source: 'explore_preview',
    })
  }

  const shareCrosshair = async (method) => {
    if (crosshairShareStatus === 'working') return
    const { shareUrl, nativeData } = crosshairShareData()

    setCrosshairShareStatus('working')
    try {
      if (method === 'native_share') {
        const shared = await shareData(nativeData)
        if (!shared) throw new Error('Native share is unavailable')
        setCrosshairShareStatus('shared')
        notify(t('toast.shared'))
      } else if (method === 'link_copy' || method === 'wechat_link_copy') {
        await copyText(shareUrl)
        setCrosshairShareStatus('link_copied')
        notify(method === 'wechat_link_copy' ? t('share.wechatCopied') : t('toast.linkOnlyCopied'))
      } else {
        await copyText(t('share.crosshairBundle', {
          name: selected.name,
          code: selected.code,
          url: shareUrl,
        }))
        setCrosshairShareStatus('bundle_copied')
        notify(t('toast.linkCopied'))
      }

      trackShareSuccess({
        method,
        contentType: 'crosshair',
        itemId: selected.id,
        crosshair_category: selected.category,
        shared_color: selectedCodeColorKey,
        shared_map: background,
        interactionSource: 'explore_preview',
      })
      if (crosshairShareTimer.current) window.clearTimeout(crosshairShareTimer.current)
      crosshairShareTimer.current = window.setTimeout(() => {
        setCrosshairShareStatus('idle')
        if (method === 'native_share') setShowCrosshairShareDialog(false)
      }, method === 'native_share' ? 900 : 2400)
    } catch (error) {
      if (error?.name === 'AbortError') {
        trackEvent('share_cancel', { content_type: 'crosshair', item_id: selected.id })
        setCrosshairShareStatus('idle')
        return
      }
      console.error('Unable to share the crosshair.', error)
      trackEvent('share_error', {
        content_type: 'crosshair',
        item_id: selected.id,
        method,
        error_name: error?.name || 'unknown',
      })
      setCrosshairShareStatus('error')
      notify(t('toast.shareFailed'), 'error')
      if (crosshairShareTimer.current) window.clearTimeout(crosshairShareTimer.current)
      crosshairShareTimer.current = window.setTimeout(() => setCrosshairShareStatus('idle'), 2400)
    }
  }

  const selectCrosshair = (item, interactionSource = 'catalog_grid') => {
    if (route.type === 'catalog') {
      writeCatalogSession({ query, activeFilter, catalogSort, catalogLimit, scrollY: window.scrollY, restore: true })
    }
    setSelectedId(item.id)
    setRecentIds((current) => [item.id, ...current.filter((id) => id !== item.id)].slice(0, 8))
    trackEvent('select_content', {
      content_type: 'crosshair',
      item_id: item.id,
      crosshair_name: item.shortName,
      crosshair_category: item.category,
      is_pro: Boolean(item.isPro),
      interaction_source: interactionSource,
    })
  }

  const changeCrosshairColor = (option) => {
    try {
      const nextCode = updateCrosshairColor(selected.code, { preset: option.preset })
      setCopyFeedback(null)
      setColorOverrides((current) => ({ ...current, [selected.id]: nextCode }))
      trackEvent('crosshair_color_change', {
        crosshair_id: selected.id,
        color_key: option.key,
        interaction_source: 'explore_preview',
      })

    } catch {
      notify(t('errors.invalidColor'), 'error')
    }
  }

  const restoreCrosshairColor = () => {
    setCopyFeedback(null)
    setColorOverrides((current) => {
      const remaining = { ...current }
      delete remaining[selected.id]
      return remaining
    })
  }

  const changeBackground = (nextBackground) => {
    setBackground(nextBackground)
    trackEvent('map_change', { map_name: nextBackground, interaction_source: 'explore_preview' })

  }

  const toggleInstructions = () => {
    const willOpen = !showInstructions
    setShowInstructions(willOpen)
    if (willOpen) trackEvent('import_guide_open', { interaction_source: 'explore_preview' })
  }

  const changeFilter = (nextFilter) => {
    setActiveFilter(nextFilter)
    setCatalogLimit(CATALOG_PAGE_SIZE)
    trackEvent('filter_select', { filter_name: nextFilter })

  }

  const changeSort = (nextSort) => {
    setCatalogSort(nextSort)
    setCatalogLimit(CATALOG_PAGE_SIZE)
    trackEvent('catalog_sort_change', { sort_name: nextSort })

  }

  const openRandomCrosshair = (pool, interactionSource) => {
    const candidates = (pool?.length ? pool : allCrosshairs).filter((item) => item.id !== selected.id)
    const next = randomItem(candidates) || pool?.[0] || allCrosshairs[0]
    selectCrosshair(next, interactionSource)
    trackEvent('random_crosshair', { crosshair_id: next.id, interaction_source: interactionSource })

    window.location.assign(routePath(language, { type: 'crosshair', crosshairId: next.id }))
  }

  const handleFinderFocusChange = useCallback((isFocused) => {
    setFinderFocus(isFocused)
  }, [])

  const changeLanguage = (nextLanguage) => {
    trackEvent('language_change', { from_language: language, to_language: nextLanguage })
    const params = new URLSearchParams()
    if (background !== 'ascent' && (route.type === 'home' || route.type === 'crosshair')) params.set('mapa', background)
    if (route.type === 'crosshair' && crosshairColorPresets.some((option) => option.key === selectedCodeColorKey)) params.set('color', selectedCodeColorKey)
    for (const key of ['challenge', 'rank', 'utm_source', 'utm_medium', 'utm_campaign', 'qa', 'ga_debug']) {
      const value = initialParams.get(key)
      if (value) params.set(key, value)
    }
    const queryString = params.toString()
    const keepProfile = route.toolKey === 'generator' && window.location.hash.startsWith('#profile=')
    const fragment = route.type === 'tool' && (route.toolKey === 'comparison' || keepProfile) ? window.location.hash : ''
    window.location.assign(`${localizedRoutePath(nextLanguage, route)}${queryString ? `?${queryString}` : ''}${fragment}`)
  }

  const exitFinder = () => {
    const entryPageType = readFinderEntryPageType()
    if (entryPageType && window.history.length > 1) {
      window.history.back()
      return
    }
    window.location.assign(routePath(language, { type: 'catalog' }))
  }

  const catalogPath = routePath(language, { type: 'catalog' })
  const previousUrl = route.type === 'crosshair' && document.referrer ? new URL(document.referrer) : null
  const previousRoute = previousUrl?.origin === window.location.origin ? parseSeoRoute(previousUrl.pathname) : null
  const fromCollection = previousRoute?.type === 'collection' && previousRoute.locale === language
  const returnPath = fromCollection ? routePath(language, previousRoute) : catalogPath
  const fromCircle = fromCollection && language === 'en' && previousRoute.collectionKey === 'circle'
  const returnToCatalog = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const navigation = window.navigation
    const previousEntry = navigation?.entries()[navigation.currentEntry?.index - 1]
    if (previousEntry?.url && new URL(previousEntry.url).pathname === returnPath
        && new URL(previousEntry.url).origin === window.location.origin) {
      event.preventDefault()
      window.history.back()
    }
  }

  return (
    <div className={`app-shell ${finderFocus ? 'is-finder-focus' : ''}`} data-locale={language}>
      <a className="skip-to-content" href="#top">{t('nav.skip')}</a>
      <SiteHeader
        locale={language}
        route={route}
        languages={languages}
        currentLanguage={currentLanguage}
        onLanguageChange={changeLanguage}
        entryLanguageOpen={entryState?.languageOpen}
        onFinderOpen={() => trackEvent('finder_open', { interaction_source: 'navigation' })}
        t={t}
      />

      <main id="top" tabIndex={-1} data-ad-eligible={isAdEligibleRoute(route, language) ? 'true' : 'false'} className={showFinder ? 'finder-main' : route.type === 'agents' || route.type === 'guide' || route.type === 'article' || route.type === 'trust' || route.type === 'tool' || route.type === 'players' || route.type === 'paid' ? 'guide-main' : ''}>
        {route.type === 'notFound' ? (
          <section className="not-found-page">
            <span>404</span>
            <h1>{seoCopy(language).notFound.title}</h1>
            <p>{seoCopy(language).notFound.body}</p>
            <a className="primary-button" href={routePath(language, { type: 'catalog' })}>{seoCopy(language).notFound.action}</a>
          </section>
        ) : route.type === 'agents' ? (
          <LazySection {...pageLoading}><AgentsCollectionPage locale={language} /></LazySection>
        ) : route.type === 'players' ? (
          <RouteLoading label={t('loading.route')} />
        ) : route.type === 'guide' ? (
          <LazySection {...pageLoading}><ImportGuide locale={language} /></LazySection>
        ) : route.type === 'article' ? (
          <LazySection {...pageLoading}><ArticlePage entryState={entryState} copiedId={copiedId} onSelect={selectCrosshair} t={t} locale={language} articleKey={route.articleKey} crosshairs={allCrosshairs} onCopy={copyCrosshair} /></LazySection>
        ) : route.type === 'tool' && route.toolKey === 'playbook' ? (
          <LazySection {...pageLoading}><ValorantPlaybookPage locale={language} /></LazySection>
        ) : route.type === 'tool' ? (
          <LazySection {...pageLoading}><CrosshairToolsPage locale={language} toolKey={route.toolKey} crosshairs={route.toolKey === 'comparison' ? allSourceCrosshairs : allCrosshairs} onCopy={copyCrosshair} /></LazySection>
        ) : route.type === 'paid' ? (
          <LazySection {...pageLoading}><FreeCrosshairNextStep locale={language} /></LazySection>
        ) : route.type === 'trust' ? (
          <LazySection {...pageLoading}><TrustPage locale={language} pageKey={route.pageKey} /></LazySection>
        ) : showFinder ? (
          <LazySection {...pageLoading}><CrosshairFinder crosshairs={allSourceCrosshairs} copiedId={copiedId} onSelect={selectCrosshair} locale={language} onExit={exitFinder} onCopy={copyCrosshair} onFocusChange={handleFinderFocusChange} t={t} /></LazySection>
        ) : (
          <>
        {(route.type === 'home' || route.type === 'catalog') && <SeoPageIntro locale={language} type={route.type} t={t} />}
        {route.type === 'collection' && <LazySection fallback={<RouteLoading label={t('loading.route')} />}><CollectionIntro entryState={entryState} count={displayedCrosshairs.length} onSelect={selectCrosshair} locale={language} collectionKey={route.collectionKey} crosshairs={allSourceCrosshairs} copiedId={copiedId} onCopy={copyCrosshair} t={t} /></LazySection>}

        {route.type === 'catalog' && (
          <CatalogSearch
            query={query}
            firstResult={visibleCrosshairs[0]}
            resultCount={visibleCrosshairs.length}
            onQueryChange={(value) => { setQuery(value); setCatalogLimit(CATALOG_PAGE_SIZE) }}
            onClear={() => { setQuery(''); setCatalogLimit(CATALOG_PAGE_SIZE) }}
            onSelect={(item) => {
              selectCrosshair(item, 'search_enter')
              window.location.assign(routePath(language, { type: 'crosshair', crosshairId: item.id }))
            }}
            t={t}
          />
        )}

        {route.type === 'crosshair' && (
          <div className="crosshair-return-row">
            <a href={returnPath} onClick={returnToCatalog}>
              <Icon name="arrowLeft" size={17} /> {fromCircle ? 'Back to circle crosshairs' : t(fromCollection ? 'catalogUx.backToCollection' : 'catalogUx.backToResults')}
            </a>
          </div>
        )}

        {(route.type === 'home' || route.type === 'crosshair') && (
          <CrosshairPreviewWorkspace
            locale={language}
            route={route}
            selected={selected}
            selectedCodeColorKey={selectedCodeColorKey}
            activeBackground={activeBackground}
            activeBackgroundName={activeBackgroundName}
            background={background}
            showPreviewSettings={showPreviewSettings}
            showInstructions={showInstructions}
            copiedId={selectedCopyId}
            shareStatus={crosshairShareStatus}
            previewScale={MAIN_PREVIEW_SCALE}
            onToggleSettings={() => setShowPreviewSettings(!showPreviewSettings)}
            onBackgroundChange={changeBackground}
            onColorChange={changeCrosshairColor}
            colorChanged={Boolean(colorOverrides[selected.id])}
            onRestoreColor={restoreCrosshairColor}
            onCopy={copyCrosshair}
            onToggleInstructions={toggleInstructions}
            onShare={openCrosshairShare}
            t={t}
          />
        )}

        {(route.type === 'home' || route.type === 'crosshair') && (
          <ContrastPanel locale={language} t={t} crosshair={selected} background={activeBackground.value}
            onBackgroundChange={changeBackground} onColorChange={changeCrosshairColor}
            onRestoreColor={colorOverrides[selected.id] && restoreCrosshairColor}
            onCopy={copyCrosshair} copiedId={selectedCopyId} entryState={entryState} />
        )}
        {route.type === 'home' && (
          <LazySection fallback={null}>
            <FootprintComparison locale={language} context="home" items={allSourceCrosshairs}
              background={background} methodOpen={entryState?.methodOpen} changesOpen={entryState?.changesOpen} onCopy={copyCrosshair} copiedId={copiedId} t={t} />
          </LazySection>
        )}
        {route.type === 'crosshair' && (
          <LazySection fallback={<RouteLoading label={t('loading.route')} />}>
            <CrosshairSeoDetails crosshair={selected} items={allSourceCrosshairs} locale={language}
              background={background} methodOpen={entryState?.methodOpen} changesOpen={entryState?.changesOpen} onCopy={copyCrosshair} copiedId={selectedCopyId || (copiedId !== selected.id ? copiedId : null)} t={t} />
          </LazySection>
        )}

        {(route.type === 'home' || route.type === 'catalog' || route.type === 'crosshair' || route.type === 'collection') && (
          <CrosshairCollectionSection
            locale={language}
            route={route}
            displayedCrosshairs={displayedCrosshairs}
            openCodes={entryState?.codes}
            visibleCrosshairs={visibleCrosshairs}
            selected={selected}
            copiedId={copiedId}
            filters={filters}
            recentIds={recentIds}
            activeFilter={activeFilter}
            catalogSort={catalogSort}
            catalogPageSize={CATALOG_PAGE_SIZE}
            onSelect={selectCrosshair}
            onCopy={copyCrosshair}
            onFilterChange={changeFilter}
            onSortChange={changeSort}
            onRandom={openRandomCrosshair}
            onLoadMore={(pageSize) => setCatalogLimit((current) => current + pageSize)}
            onClear={() => { setQuery(''); setCatalogLimit(CATALOG_PAGE_SIZE); changeFilter('all') }}
            t={t}
          />
        )}
        {route.type === 'catalog' && <CatalogHelp locale={language} t={t} />}
        {route.type === 'collection' && <LazySection fallback={<RouteLoading label={t('loading.route')} />}><SeoCollectionDetails focusedQuestion={entryState?.focusedQuestion} openQuestions={entryState?.summaries} locale={language} collectionKey={route.collectionKey} /></LazySection>}
        {route.type === 'home' && <LazySection fallback={<RouteLoading label={t('loading.route')} />}><HomeResourceDirectory locale={language} /></LazySection>}
        {(route.type === 'home' || route.type === 'catalog') && <LazySection fallback={null}><PublisherValueSection locale={language} type={route.type} /></LazySection>}
          </>
        )}
      </main>

      <SiteFooter locale={language} />


      {toast && <div className={`toast ${toast.type === 'error' ? 'is-error' : ''}`} role="status"><span><Icon name={toast.type === 'error' ? 'x' : 'check'} size={15} strokeWidth={2.5} /></span>{toast.message}</div>}
      {activeCodeDialogItem && (
        <CodeDialog crosshair={activeCodeDialogItem} onClose={() => setCodeDialogItem(null)} onCopy={copyCrosshair} t={t} />
      )}
      {showCrosshairShareDialog && (
        <LazySection fallback={null}>
          <CrosshairShareDialog
            crosshair={selected}
            mapName={activeBackgroundName}
            colorName={t(`colors.${selectedCodeColorKey}`)}
            isWeChatBrowser={weChatBrowser}
            showWeChatFallback={language === 'zh-CN' || weChatBrowser}
            nativeShareAvailable={!weChatBrowser && canShareData(crosshairShareData().nativeData)}
            status={crosshairShareStatus}
            onClose={() => setShowCrosshairShareDialog(false)}
            onNativeShare={() => shareCrosshair('native_share')}
            onCopyLink={() => shareCrosshair(language === 'zh-CN' || weChatBrowser ? 'wechat_link_copy' : 'link_copy')}
            onCopyBundle={() => shareCrosshair('link_code_copy')}
            t={t}
          />
        </LazySection>
      )}
    </div>
  )
}
