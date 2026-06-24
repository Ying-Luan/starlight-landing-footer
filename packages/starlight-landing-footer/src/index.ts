/**
 * Starlight Landing Footer plugin entry
 *
 * @packageDocumentation
 */

import { fileURLToPath } from 'node:url'

import type { StarlightPlugin } from '@astrojs/starlight/types'

import { DEFAULT_FOOTER_CONTENT, setCustomContent, setCustomIsLandingPageFn } from './libs/landing'
import type { LandingFooterOptions } from './types'

/**
 * Starlight Landing Footer plugin
 *
 * @param options - Plugin options
 *
 * @returns A Starlight plugin object
 */
export default function starlightLandingFooter(
  options: LandingFooterOptions = {}
): StarlightPlugin {
  return {
    name: 'starlight-landing-footer',
    hooks: {
      'config:setup': ({ config, updateConfig }) => {
        if (options.isLandingPageFn) setCustomIsLandingPageFn(options.isLandingPageFn)
        setCustomContent(options.content ?? [DEFAULT_FOOTER_CONTENT])

        updateConfig({
          components: {
            ...config.components,
            Footer: fileURLToPath(new URL('./components/ConditionalFooter.astro', import.meta.url)),
          },
        })
      }
    }
  }
}

export { DEFAULT_FOOTER_CONTENT }
