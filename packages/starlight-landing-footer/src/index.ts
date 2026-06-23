import { fileURLToPath } from 'node:url'
import type { StarlightPlugin } from "@astrojs/starlight/types"

import { setCustomIsLandingPageFn } from './libs/landing'
import type { LandingFooterOptions } from './types'

export default function starlightLandingFooter(options: LandingFooterOptions = {}): StarlightPlugin {
  if (options.isLandingPageFn) setCustomIsLandingPageFn(options.isLandingPageFn)

  return {
    name: 'starlight-landing-footer',
    hooks: {
      'config:setup': ({ config, updateConfig }) => {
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
