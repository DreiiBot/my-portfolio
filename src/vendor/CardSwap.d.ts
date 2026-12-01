import type { ForwardRefExoticComponent, HTMLAttributes, ReactNode, RefAttributes } from 'react'

export interface CardSwapItem {
  title?: string
  image?: string
  icon?: ReactNode
  alt?: string
}

export interface CardSwapProps {
  items?: CardSwapItem[]
  width?: number
  height?: number
  cardDistance?: number
  verticalDistance?: number
  depth?: number
  skewAmount?: number
  visibleCards?: number
  delay?: number
  autoplay?: boolean
  pauseOnHover?: boolean
  draggable?: boolean
  speed?: number
  bounce?: number
  parallax?: number
  hoverSpread?: number
  dim?: number
  cardRadius?: number
  intro?: boolean
  theme?: 'dark' | 'light'
  onCardClick?: (index: number) => void
  /** Called with the index of the card that is now at the front. */
  onChange?: (frontIndex: number) => void
  className?: string
  children?: ReactNode
}

export interface CardSwapHandle {
  next: () => void
  prev: () => void
}

export const Card: ForwardRefExoticComponent<
  HTMLAttributes<HTMLDivElement> & { customClass?: string } & RefAttributes<HTMLDivElement>
>

declare const CardSwap: ForwardRefExoticComponent<CardSwapProps & RefAttributes<CardSwapHandle>>
export default CardSwap
