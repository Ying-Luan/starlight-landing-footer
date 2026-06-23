import type { IsLandingPageFn } from '../types'

let customIsLandingPageFn: IsLandingPageFn | undefined

export function isLandingPage(id: string, locale: string | undefined): boolean {
  return customIsLandingPageFn ? customIsLandingPageFn(id) : id === (locale ?? "")
}

export function setCustomIsLandingPageFn(fn: IsLandingPageFn): void {
  customIsLandingPageFn = fn
}
