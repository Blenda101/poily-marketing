/**
 * Availability: whether a thing the site describes can be used today.
 *
 * The site deliberately projects the total package — the shape of the platform, not only
 * the slice that is finished. That is a positioning decision and it stays. What does not
 * stay is a page that lets a customer believe an unbuilt capability is already theirs:
 * a tick in a comparison table and a bare "Yes" in an FAQ are the two most testable forms
 * a claim can take, and Poily's own knowledge base is the authority on which are true.
 *
 * So anything not yet shipped is marked, and the mark renders. Absent means available.
 *
 * Two marks, never a date or a number:
 *   'next'    — being built now, and the owner stands behind it shipping. Use sparingly:
 *               every 'next' is a promise a buyer can hold us to.
 *   'roadmap' — planned, not started (or not committed).
 * Priority order lives in the internal roadmap (handoffs POILY_ROADMAP_PRIORITIES.md),
 * never on the site.
 */
export type Availability = 'roadmap' | 'next'

/** Anything not yet available — either mark. Absent (or a plain boolean) means shipped. */
export const isPlanned = (a: unknown): a is Availability => a === 'roadmap' || a === 'next'

/** Short pill for 'next', next to a name. */
export const NEXT_LABEL = 'Coming next'

/** Terse mark for 'next', inside a table cell or beside a card heading. */
export const NEXT_MARK = 'Next'

/** Short pill, next to a name. */
export const ROADMAP_LABEL = 'On the roadmap'

/** Terse mark, inside a table cell or beside a card heading. */
export const ROADMAP_MARK = 'Roadmap'

/** Page-level note, wherever anything on the page is marked. */
export const ROADMAP_NOTE =
  'Marked “Next” means in development now; “Roadmap” means planned. Neither is available yet, and neither is included in a plan you buy today.'
