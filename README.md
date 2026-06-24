<div align="center">
  <h1>starlight-landing-footer</h1>
  <p>Starlight plugin that provides a quick and easy way to define a custom footer on landing pages.</p>
</div>

## Installation

```bash
pnpm add starlight-landing-footer
```

## Usage

```js
// astro.config.mjs
import starlight from '@astrojs/starlight'
import starlightLandingFooter from 'starlight-landing-footer'

export default defineConfig({
  integrations: [
    starlight({
      plugins: [starlightLandingFooter()],
    }),
  ],
})
```

## Options

```js
// astro.config.mjs
import starlight from '@astrojs/starlight'
import starlightLandingFooter, { DEFAULT_FOOTER_CONTENT } from 'starlight-landing-footer'

export default defineConfig({
  integrations: [
    starlight({
      plugins: [starlightLandingFooter({
        content: ['My line', 'Another line', DEFAULT_FOOTER_CONTENT],
        isLandingPageFn: (id) => id === '',
      })],
    }),
  ],
})
```

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `string[]` | `[DEFAULT_FOOTER_CONTENT]` | Custom footer lines, each rendered as `<p>`, supports HTML |
| `isLandingPageFn` | `(id: string) => boolean` | `id === (locale ?? '')` | Custom landing page detection |

## Testing

A playground is included to test the plugin locally:

```bash
cd playground
pnpm dev
```
