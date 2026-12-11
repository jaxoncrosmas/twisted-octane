import logoIcon1x from '~/assets/img/twisted-octane-1x.webp'
import logoIcon2x from '~/assets/img/twisted-octane-2x.webp'
import logoText1x from '~/assets/img/twisted-octane-text-1x.webp'
import logoText2x from '~/assets/img/twisted-octane-text-2x.webp'

export interface ResponsiveImageAsset {
  src1x: string
  src2x: string
  srcset: string
  width: number
  height: number
}

export const brandLogos = {
  withText: {
    src1x: logoText1x,
    src2x: logoText2x,
    srcset: `${logoText1x} 1x, ${logoText2x} 2x`,
    width: 600,
    height: 600
  },
  icon: {
    src1x: logoIcon1x,
    src2x: logoIcon2x,
    srcset: `${logoIcon1x} 1x, ${logoIcon2x} 2x`,
    width: 600,
    height: 600
  }
} as const satisfies Record<string, ResponsiveImageAsset>
