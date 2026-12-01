import { lightOptions } from './glassLight'
import { SpecularLight } from './vendor/SpecularButton'

// The page's one material is liquid glass (see "The material" in styles.css).

/** The rim light, drawn around the element it is placed in (which must be positioned). */
export function Light({ radius = 999 }: { radius?: number }) {
  return <SpecularLight radius={radius} {...lightOptions} />
}
