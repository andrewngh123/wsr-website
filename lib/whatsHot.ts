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
      'Our 2026 rankings are here! USA tops the World Ranking of Countries in Elite Sport (WRCES) for the ' +
      '12th consecutive year, and the World Sport Power Index (WSPI) for the 5th consecutive year! ' +
      "France dethrones Japan as the World's Fittest Country! " +
      'Jamaica takes the WRCES Merit Ranking for the 5th consecutive year!',
    href: '/rankings/elite-sport',
  },
]
