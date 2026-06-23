import { fileURLToPath } from 'node:url'
import type { StarlightPlugin } from "@astrojs/starlight/types"

export default function starlightLandingFooter(): StarlightPlugin {
  return {
    name: 'starlight-landing-footer',
    hooks: {
      'config:setup': ({ config, updateConfig }) => {
        updateConfig({
          components: {
            ...config.components,
            Footer: fileURLToPath(new URL('./ConditionalFooter.astro', import.meta.url)),
          },
        })
      }
    }
  }
}
