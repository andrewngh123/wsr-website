// ─────────────────────────────────────────────────────────────────────────────
//  👇 THE "WHAT'S HOT" NEWS TICKER — EDIT THE HEADLINES HERE  👇
//
//  This is the scrolling bar under the navbar, like the news ticker along the
//  bottom of a TV channel. To post a new update, edit the text below.
//
//  • Add more than one item and they scroll past one after another.
//  • `href` is optional — if set, the headline becomes clickable.
//  • To hide the bar entirely, set WHATS_HOT_ENABLED to false.
// ─────────────────────────────────────────────────────────────────────────────

export const WHATS_HOT_ENABLED = true

export interface HotItem {
  /** The headline text that scrolls past. */
  text: string
  /** Optional link — makes the headline clickable. */
  href?: string
}

export const WHATS_HOT: HotItem[] = [
  {
    text:
      'The 2026 Final Ranking is here! USA finishes 1st, followed by France, Great Britain, Italy and Spain!',
    href: '/rankings/elite-sport',
  },
]
