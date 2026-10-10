# frontend-template

## 0.2.0

### Minor Changes

- 796a242: Sidebar: collapses to an icon rail (with tooltips on the correct side in RTL) instead of disappearing, remembers its collapsed state across reloads, shows a brand header, closes the mobile sheet after navigating, and no longer marks `/items` active on `/items-archive`. Home cards keep the trend badge inside the card for long values. Dashboard is now an app shell: only the main area scrolls, so the header and sidebar never drift from the page (including the macOS overscroll bounce); the router resets and restores that area's scroll.
