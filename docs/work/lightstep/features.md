---
sidebar_position: 2
---

# Features

## Reading Plans

Lightsteps ships two reading styles, selectable at any time from the settings sheet or during onboarding.

### One-Year Plan

The one-year plan divides the entire Bible into 365 daily segments, loaded from `yearPath.json`.

- Each day has an assigned set of chapters across one or more books
- A **Suggested Reading banner** surfaces today's assignment on the home screen
- A **day-lock mechanism** (`SuggestedReadingDayLock`, stored in UserDefaults) pins the day's suggestion so it stays stable across app launches within the same calendar day
- Chapters in today's plan are highlighted in the tracking grid with a "halo" style so you can identify them at a glance

### Free Reading

Free reading imposes no schedule — you read any book and any chapter in any order.

- Chapters are marked complete independently, with no reference to the year-plan calendar
- The Suggested Reading banner adapts to show the next unread section rather than a fixed daily assignment
- Ideal for topical study, re-reading, or parallel reading across multiple books

---

## Chapter Tracking Grid

Each book in the sidebar expands to a grid of squares — one square per chapter.

| Interaction | Action |
|---|---|
| Tap a square | Toggle that chapter read/unread |
| Long-press a book title | Mark or unmark all chapters in that book |
| Tap a split-chapter square | Open the split-chapter sheet to mark individual sub-segments |

The grid adapts to any book length: from 1 chapter (Obadiah) up to 150 (Psalms). For books with very many chapters the grid collapses and can be expanded with a disclosure control.

### Split Chapters

Some books in the one-year plan divide a single chapter into multiple sub-segments (e.g. a long Psalm split across two reading days). These appear as subdivided squares in the grid. Tapping one opens a bottom sheet (`SplitChapterSheetContext`) where you can toggle each sub-segment independently.

---

## Suggested Reading Banner

The banner at the top of the home screen shows:

- The book title(s) and chapter range(s) for today's reading
- A circular progress indicator showing chapters completed today vs. chapters assigned
- A **Mark as Read** button that marks all of today's assigned chapters in one tap
- In Free Reading mode, the banner shows the next unread book/chapter pair instead

---

## Progress Rings

Three concentric rings sit below the banner, each drawn in the active theme's `RingPalette` colours:

| Ring | What it tracks |
|---|---|
| Outer | Total chapters read across both Testaments |
| Middle | Christian Greek Scriptures (New Testament) |
| Inner | Hebrew-Aramaic Scriptures (Old Testament / Hebrew Bible) |

Each ring shows the count of completed chapters and the total available, along with a percentage label at its centre.

---

## Themes

Four visual themes are available. Each theme drives the background gradient, ring accent colours, and tint colours throughout the UI. See [Settings → Themes](./settings#themes-apptheme) for the full reference.

---

## Localization

The app ships English and Brazilian Portuguese string catalogs (`Localizable.xcstrings`) and separate JSON tracker configs for each locale (`tracker.en.json`, `tracker.pt-BR.json`). Language can be fixed independently of the device locale via the in-app language setting. See [Settings → Language](./settings#language-applanguage) for details.
