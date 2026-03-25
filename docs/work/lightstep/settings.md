---
sidebar_position: 5
---

# Settings

All settings are defined as enums in `ProfileSettings.swift` and persisted in UserDefaults as raw `String` values via `@AppStorage`. The settings sheet is presented from `ProfileSheetView`.

---

## Themes (`AppTheme`) {#themes-apptheme}

| Raw value | Display name | Character |
|---|---|---|
| `ocean` | Ocean | Cool blues and teals; evokes calm open water |
| `system` | Fit | Uses iOS system grouped background — blends with the OS theme |
| `sunrise` | Sunrise | Warm peach and pink tones; soft morning feel |
| `amethyst` | Amethyst | Soft purples and lavender |

Each theme drives:
- **`ThemeBackgroundView`** — gradient colours for light and dark palettes
- **`RingPalette`** — three accent fill colours for the progress rings
- **Tint colours** throughout interactive elements

---

## Appearance Modes (`AppearanceMode`)

| Raw value | Behaviour |
|---|---|
| `system` | Follows the iOS light/dark mode setting |
| `light` | Forces the light palette regardless of the device setting |
| `dark` | Forces the dark palette regardless of the device setting |

The resolved palette is expressed as a single `usesLightPalette: Bool` computed in `ContentView` by comparing `AppearanceMode` against the SwiftUI `colorScheme` environment value. This bool is passed down to `ThemeBackgroundView` and all colour-aware subviews so they never need to read the environment independently.

---

## Language (`AppLanguage`) {#language-applanguage}

| Raw value | Locale identifier | Display name |
|---|---|---|
| `system` | Auto-detected | System (follows device language) |
| `english` | `en` | English |
| `portugueseBrazil` | `pt-BR` | Português (Brasil) |

`AppLocalization.resolvedLocaleIdentifier(for:)` converts an `AppLanguage` to a locale string. The resolver checks `Locale.preferredLanguages` for the `system` case and falls back to `en` for any device language not in the supported set (`["en", "pt-BR"]`).

The resolved locale identifier is used to:
1. Load the correct tracker config (`tracker.en.json` or `tracker.pt-BR.json`)
2. Resolve localised strings from `Localizable.xcstrings`

---

## Reading Style (`ReadingStyle`)

| Raw value | Description |
|---|---|
| `oneYear` | Structured 365-day plan — chapters assigned per day from `yearPath.json` |
| `free` | No schedule — read any book and chapter in any order |

The reading style is also presented during onboarding so users can choose their preferred mode before seeing any reading content.

---

## Storage keys

All settings are stored as raw string values in `UserDefaults` (the app's standard suite). The `@AppStorage` property wrapper in `ContentView` and `ProfileSheetView` keeps them in sync automatically.

| Setting | UserDefaults key |
|---|---|
| Theme | `app.theme` |
| Appearance mode | `app.appearanceMode` |
| Language | `app.language` |
| Reading style | `app.readingStyle` |
| Nickname | `app.nickname` |
| Avatar image data | `app.avatarImageData` |
