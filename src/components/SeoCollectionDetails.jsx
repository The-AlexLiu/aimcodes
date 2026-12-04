import SeoTopicLinks from './SeoTopicLinks.jsx'
import { collectionCopy } from '../seo/collectionContent.js'
import { guideArticleCopy } from '../seo/articles.js'
import { seoToolCopy } from '../seo/toolContent.js'
import { DISCOVERABLE_COLLECTION_KEYS, routePath } from '../seo/routes.js'
import { reviewCopy } from '../seo/octoberReviewContent.js'

export default function SeoCollectionDetails({ locale, collectionKey, openQuestions, focusedQuestion }) {
  const content = collectionCopy(locale, collectionKey)
  const discoverableCollectionSet = new Set(DISCOVERABLE_COLLECTION_KEYS)
  const relatedCollections = (content.relatedCollectionKeys || [])
    .filter((relatedCollectionKey) => discoverableCollectionSet.has(relatedCollectionKey))
    .map((relatedCollectionKey) => ({
      key: `collection-${relatedCollectionKey}`,
      href: routePath(locale, { type: 'collection', collectionKey: relatedCollectionKey }),
      label: collectionCopy(locale, relatedCollectionKey).title,
    }))
  const relatedGuides = (content.relatedArticleKeys || []).map((articleKey) => ({
    key: `article-${articleKey}`,
    href: routePath(locale, { type: 'article', articleKey }),
    label: guideArticleCopy(locale, articleKey).title,
  }))
  const relatedTools = (content.relatedToolKeys || []).map((toolKey) => ({
    key: `tool-${toolKey}`,
    href: routePath(locale, { type: 'tool', toolKey }),
    label: seoToolCopy(locale, toolKey).title,
  }))
  const relatedLabel = {
    en: 'Keep exploring', es: 'Sigue explorando', 'pt-BR': 'Continue explorando', 'zh-CN': '继续试准星', ja: '関連するクロスヘアも見る',
  }[locale] || 'Keep exploring'
  const faqLabel = {
    en: 'Common questions', es: 'Preguntas habituales', 'pt-BR': 'Dúvidas comuns', 'zh-CN': '大家常问', ja: 'よくある質問',
  }[locale] || 'Common questions'

  return (
    <section className="seo-collection-details">
      {content.featuredCodes && <SeoTopicLinks locale={locale} activeCollection={collectionKey} collectionKeys={content.introCollectionKeys} />}
      <div className="seo-collection-copy">
        {content.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {collectionKey === 'best' && <a href={routePath(locale, { type: 'catalog' })}>{reviewCopy(locale).best.database}</a>}
      </div>
      {content.selection?.length > 0 && (
        <section className="seo-collection-method">
          <h2>{content.selectionTitle}</h2>
          {Array.isArray(content.selection)
            ? <ul>{content.selection.map((item) => <li key={item}>{item}</li>)}</ul>
            : <p>{content.selection}</p>}
        </section>
      )}
      {content.settings?.length > 0 && (
        <section className="seo-collection-method">
          <h2>{content.settingsTitle}</h2>
          <ul>{content.settings.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      )}
      <div className="seo-faq">
        <h2>{faqLabel}</h2>
        {content.faq.map(([question, answer]) => (
          <details key={question} open={openQuestions?.has(question) || undefined}>
            <summary ref={focusedQuestion === question ? (node) => {
              // The FAQ can load after the app has temporarily returned focus to main.
              if (node && document.activeElement?.id === 'top') node.focus({ preventScroll: true })
            } : undefined}>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
      {(relatedCollections.length > 0 || relatedGuides.length > 0 || relatedTools.length > 0) && (
        <nav className="seo-context-links" aria-label={relatedLabel}>
          <h2>{relatedLabel}</h2>
          <div>
            {[...relatedCollections, ...relatedGuides, ...relatedTools].map((item) => <a key={item.key} href={item.href}>{item.label}</a>)}
          </div>
        </nav>
      )}
    </section>
  )
}
