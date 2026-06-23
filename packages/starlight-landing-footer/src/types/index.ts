export type IsLandingPageFn = (id: string) => boolean

export interface LandingFooterOptions {
  isLandingPageFn?: IsLandingPageFn
}
