import type { CSSProperties, ReactElement, ReactNode } from 'react'
import type { SpecularLightOptions } from './SpecularButton'

export interface DockMenuRow {
  label?: string
  separator?: boolean
  disabled?: boolean
  checked?: boolean
  items?: DockMenuRow[]
  onClick?: () => void
}

export interface DockItem {
  /** What the tile shows: an icon, usually. */
  icon?: ReactNode
  label?: string
  onClick?: () => void
  /** Shows the indicator dot under the item. */
  active?: boolean
  badge?: string | number | boolean
  menu?: DockMenuRow[]
  separator?: boolean
  className?: string
}

export interface DockProps {
  items?: DockItem[]
  position?: 'bottom' | 'top' | 'left' | 'right'
  theme?: 'dark' | 'light'
  baseItemSize?: number
  magnification?: number
  distance?: number
  panelHeight?: number
  gap?: number
  roundness?: number
  spring?: { mass?: number; stiffness?: number; damping?: number }
  bounce?: boolean
  autoHide?: boolean
  tiles?: boolean
  showLabels?: boolean
  showIndicators?: boolean
  showBadges?: boolean
  badgeColor?: string
  accentColor?: string
  /** Puts the Specular Button's light around every tile. Pass options to tune it. */
  specular?: boolean | SpecularLightOptions
  className?: string
  style?: CSSProperties
}

export default function Dock(props: DockProps): ReactElement
