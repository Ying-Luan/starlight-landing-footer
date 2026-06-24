/**
 * Landing page detection and default content
 *
 * @packageDocumentation
 */

import type { IsLandingPageFn } from '../types'

/**
 * `Symbol.for` key for custom footer content stored on `globalThis`
 *
 * @readonly
 */
const CONTENT_KEY = Symbol.for('starlight-landing-footer:content')

/**
 * `Symbol.for` key for custom landing page detection function stored on `globalThis`
 *
 * @readonly
 */
const FN_KEY = Symbol.for('starlight-landing-footer:isLandingPageFn')

/**
 * Default footer content
 *
 * @readonly
 */
export const DEFAULT_FOOTER_CONTENT =
  `Powered by 🌟 <a href="https://starlight.astro.build/">Astro's Starlight</a>`

/**
 * Returns the custom footer content if set
 *
 * @returns Custom content array or undefined
 */
export function getCustomContent(): string[] | undefined {
  return (globalThis as Record<symbol, unknown>)[CONTENT_KEY] as string[] | undefined
}

/**
 * Sets custom footer content
 *
 * @param content - Array of HTML strings
 */
export function setCustomContent(content: string[]): void {
  (globalThis as Record<symbol, unknown>)[CONTENT_KEY] = content
}

/**
 * Checks whether the current page is a landing page
 *
 * @param id - The current page slug
 * @param locale - The current locale code
 *
 * @returns Whether the page is a landing page
 */
export function isLandingPage(id: string, locale: string | undefined): boolean {
  const fn = (globalThis as Record<symbol, unknown>)[FN_KEY] as IsLandingPageFn | undefined
  return fn ? fn(id) : id === (locale ?? "")
}

/**
 * Sets a custom landing page detection function
 *
 * @param fn - Custom detection function
 */
export function setCustomIsLandingPageFn(fn: IsLandingPageFn): void {
  (globalThis as Record<symbol, unknown>)[FN_KEY] = fn
}
