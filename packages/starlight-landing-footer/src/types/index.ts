/**
 * Plugin type definitions
 *
 * @packageDocumentation
 */

/**
 * Custom landing page detection function
 *
 * @param id - The current page slug
 *
 * @returns Whether the page is a landing page
 */
export type IsLandingPageFn = (id: string) => boolean

/**
 * Plugin options
 */
export interface LandingFooterOptions {
  /**
   * Custom landing page detection logic
   */
  isLandingPageFn?: IsLandingPageFn
  /**
   * Custom footer content, each item rendered as `<p>`, supports HTML
   */
  content?: string[]
}
