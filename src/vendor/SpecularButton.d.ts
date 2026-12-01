import type { ButtonHTMLAttributes, ReactElement, ReactNode } from 'react'

export interface SpecularLightOptions {
  radius?: number
  lineColor?: string
  baseColor?: string
  intensity?: number
  idleIntensity?: number
  shineSize?: number
  shineFade?: number
  thickness?: number
  glow?: number
  speed?: number
  followMouse?: boolean
  proximity?: number
  autoAnimate?: boolean
  disabled?: boolean
}

export interface SpecularButtonProps
  extends SpecularLightOptions,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  tint?: string
  tintOpacity?: number
  blur?: number
  textColor?: string
}

/** The light on its own, drawn around its parent element. */
export const SpecularLight: (props: SpecularLightOptions) => ReactElement

declare const SpecularButton: (props: SpecularButtonProps) => ReactElement
export default SpecularButton
