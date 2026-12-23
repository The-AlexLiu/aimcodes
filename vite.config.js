import { readFile } from 'node:fs/promises'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { adsenseAccount } from './scripts/adsense-verification.mjs'

// Localized pages inherit this head from the Vite entry. No ad script or ad request.
const publisherVerification = {
  name: 'aimcodes-publisher-verification',
  apply: 'build',
  async transformIndexHtml() {
    const record = await readFile(new URL('./public/ads.txt', import.meta.url), 'utf8')
    return [{
      tag: 'meta',
      attrs: { name: 'google-adsense-account', content: adsenseAccount(record) },
      injectTo: 'head',
    }]
  },
}

export default defineConfig({
  base: '/',
  plugins: [react(), publisherVerification],
  build: {
    assetsInlineLimit: 4096,
    sourcemap: false,
    rolldownOptions: {
      output: {
        codeSplitting: {
          // Keep shared core data separate from route-specific editorial text.
          groups: [{
            // The generator imports every theme. Serve its 30 tiny presets in a single request.
            name: 'agent-presets',
            test: /\/src\/data\/\w+Crosshair\.js$/,
            includeDependenciesRecursively: false,
          }, {
            name: 'collection-editorial',
            test: /\/src\/(seo\/(collectionContent|demandCollectionContent|growthCollectionContent|nextCollectionContent|searchIntentCollections|searchOpportunityContent)\.js|components\/SeoTopicLinks\.jsx)$/,
            includeDependenciesRecursively: false,
          }, {
            name: 'seo-core',
            test: /\/src\/seo\/(routes|content|collectionExpansionContent|japaneseContent)\.js$/,
            includeDependenciesRecursively: false,
          }],
        },
      },
    },
  },
})
