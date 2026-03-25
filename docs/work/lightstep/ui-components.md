---
sidebar_position: 4
---

# UI Components

## ContentView

**File:** `bibletracker/ContentView.swift` (~3 200 lines)

The root SwiftUI view. Owns all top-level state and orchestrates the entire app.

### Responsibilities

- Loads `TrackerRoot` (via `TrackerConfigLoader`) and `YearPathBookMap` (via `YearPathLoader`) on launch
- Holds `@State` / `@AppStorage` for reading selections, split-unit records, chapter logs, day lock, nickname, avatar image data, theme, appearance mode, language, and reading style
- Computes `SuggestedReading` from the year path (one-year mode) or the next unread section (free mode)
- Renders three progress rings via `RingPalette` colours derived from the active theme
- Hosts a scrollable list of books; each book expands to a `GroupDetailView`
- Presents `ProfileSheetView` as a modal sheet when the profile button is tapped
- Applies `ThemeBackgroundView` as a full-screen background behind all content

### Key private types

| Type | Purpose |
|---|---|
| `CombinedYearPathGroup` | Groups multiple books sharing a single year-plan day entry |
| `SuggestedReading` | Immutable snapshot of today's recommendation (book, chapters, progress) |
| `ChapterLogRow` | One entry in the reading history log |
| `DailyChapterReadPoint` | Aggregated daily chapter count used for progress charting |
| `RingPalette` | Three fill colours + shadow opacity for the progress rings, derived from `AppTheme` |

---

## GroupDetailView

**File:** `bibletracker/GroupDetailView.swift` (~650 lines)

Renders the chapter grid for one book.

### Responsibilities

- Accepts a `BookRenderState` (pre-computed layout) and `BookYearPathState` (today's year-plan chapters) from `ContentView`
- Displays one square per chapter; filled squares = chapters already read
- Tap a square → toggles that chapter's read state via a binding closure
- Squares belonging to today's year-plan reading are given a "halo" highlight
- Long-pressing the book title marks/unmarks all chapters at once
- Split-chapter squares open a `SplitChapterSheetContext` bottom sheet for per-sub-segment toggling
- Supports collapse/expand for books with many chapters via a disclosure button

---

## ProfileSheetView

**File:** `bibletracker/ProfileSheetView.swift` (~850 lines)

A bottom sheet that combines user profile editing with all app settings.

### Bindings received from ContentView

| Binding | Type | Purpose |
|---|---|---|
| `readingStyleRaw` | `String` | Selected reading plan |
| `themeRaw` | `String` | Active colour theme |
| `appearanceModeRaw` | `String` | Light / dark / system |
| `appLanguageRaw` | `String` | Language override |
| `nickname` | `String` | User display name |
| `avatarImageData` | `Data?` | JPEG data for the avatar image |

### Sections

- **Profile** — nickname text field and avatar image picker (`PhotosPickerItem`). Selected photos go through a crop flow before being stored as JPEG in UserDefaults
- **Reading Style** — segmented control for one-year vs. free reading
- **Appearance** — theme picker and appearance mode (light/dark/system) picker
- **Language** — picker for English, Brazilian Portuguese, or system default
- **Reading Data** — export button (share sheet), import button (document picker), and a destructive reset button

---

## OnboardingView

**File:** `bibletracker/OnboardingView.swift` (~270 lines)

A full-screen carousel shown on the very first launch.

### Eligibility (`OnboardingEligibility.shouldPresent(...)`)

Onboarding is shown **only** when all of the following are true:
- `onboarding.hasSeenOnboarding` is `false` (or absent) in UserDefaults
- No existing tracker selections are stored in UserDefaults
- No chapter log entries exist in UserDefaults
- No day-lock data exists in UserDefaults

This prevents the onboarding from re-appearing after a reinstall that restores UserDefaults via iCloud backup.

### What it covers

1. Welcome screen with the app icon and tagline
2. Reading plan selector (one-year vs. free reading)
3. Brief explanation of the chapter grid
4. Call-to-action to start reading

On completion, `OnboardingKeys.hasSeenOnboarding` is set to `true`.

---

## ThemeBackgroundView

**File:** `bibletracker/ThemeBackgroundView.swift` (~128 lines)

A `View` that fills its container with the active theme's background. Used as a full-screen `ZStack` base in `ContentView`.

### Signature

```swift
struct ThemeBackgroundView: View {
    let theme: AppTheme
    let usesLightPalette: Bool
}
```

### Theme backgrounds

| Theme | Light palette | Dark palette |
|---|---|---|
| `.system` | `Color(.systemGroupedBackground)` | Same — adapts automatically to the OS colour scheme |
| `.sunrise` | Warm peach-to-pink gradient with subtle texture overlay | Deep rose-to-purple gradient |
| `.ocean` | Light sky-blue to pale teal gradient | Deep teal-to-navy gradient |
| `.amethyst` | Soft lavender-to-lilac gradient | Deep indigo-to-purple gradient |

The `usesLightPalette` flag is computed in `ContentView` by resolving the `AppearanceMode` against the current `colorScheme` environment value, so `ThemeBackgroundView` never reads the environment itself.
