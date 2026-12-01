import type { SpecularLightOptions } from './vendor/SpecularButton'

// The lit rim of the page's glass is the Specular Button's light, configured here once, so the dock tiles, buttons
// and every other glass part shine alike.
export const lightOptions: SpecularLightOptions = {
  lineColor: '#fff1d6',
  baseColor: '#6b6354',
  shineSize: 12,
  shineFade: 40,
}
