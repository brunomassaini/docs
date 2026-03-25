---
sidebar_position: 3
---

# Architecture

## Tech Stack

| Layer | Technology |
|---|---|
| Language | Swift 5.9+ |
| UI Framework | SwiftUI |
| State management | `@State` / `@Binding` / `@Environment` (no external library) |
| Persistence | `UserDefaults` via `@AppStorage` and direct key/value writes |
| Localization | `Localizable.xcstrings` + custom `AppLocalization` resolver |
| Data format | JSON (tracker config, year path, backup/export) |
| Photo handling | `PhotosUI` (`PhotosPickerItem`) + `ImageIO` for cropping |
| File sharing | `UniformTypeIdentifiers`, `UIDocumentPickerViewController` |
| Tests | XCTest unit tests |
| Deployment target | iOS 26.2+ |
| Bundle ID | `myself.bibletracker` |

---

## Project Structure

```
lightstep/
├── bibletracker/
│   ├── Assets.xcassets/
│   │   ├── AccentColor.colorset/       # Global accent colour
│   │   ├── AppIcon.appiconset/         # Light, dark, and tinted 1024×1024 icons
│   │   └── OnboardingAppIcon.imageset/ # Icon used in onboarding carousel
│   │
│   ├── bibletrackerApp.swift           # @main — app entry point
│   ├── ContentView.swift               # Root view; owns all top-level state (~3 200 lines)
│   ├── GroupDetailView.swift           # Per-book chapter grid (~650 lines)
│   ├── OnboardingView.swift            # First-launch onboarding carousel (~270 lines)
│   ├── ProfileSheetView.swift          # Settings bottom sheet (~850 lines)
│   ├── ProfileSettings.swift           # Settings enums (AppTheme, AppearanceMode, …)
│   ├── ThemeBackgroundView.swift       # Theme-specific gradient backgrounds
│   ├── ReadingDataBackup.swift         # Export / import data model and logic
│   ├── TrackerConfigLoader.swift       # JSON → Swift model for Bible structure
│   ├── YearPathLoader.swift            # JSON → Swift model for 365-day schedule
│   ├── AppLocalization.swift           # Locale resolution helper
│   │
│   ├── Localizable.xcstrings           # String catalogue (EN + PT-BR)
│   ├── tracker.json                    # Master Bible structure (books, chapter counts)
│   ├── tracker.en.json                 # English book/chapter titles
│   ├── tracker.pt-BR.json             # Brazilian Portuguese titles
│   └── yearPath.json                  # 365-day reading schedule
│
├── bibletrackerTests/
│   ├── AppLocalizationTests.swift
│   ├── OnboardingEligibilityTests.swift
│   ├── ReadingDataBackupTests.swift
│   └── TrackerConfigLoaderTests.swift
│
└── bibletracker.xcodeproj/
```

---

## Data Flow

```
tracker.json  ──► TrackerConfigLoader ──► TrackerRoot
                                            └─ groups[] ──► ContentView (@State)
                                                              └─ GroupDetailView (binding)

yearPath.json ──► YearPathLoader ──────► YearPathBookMap
                                            └─ daily segments ──► SuggestedReading (computed)

UserDefaults ◄──► AppStorage / direct keys
                  (selections, split units, chapter logs, day lock, settings)
```

On launch, `ContentView` loads both JSON sources and reconstructs runtime state from UserDefaults. All writes go directly back to UserDefaults so state survives app termination with no additional persistence layer.

---

## Key Types

| Type | File | Role |
|---|---|---|
| `TrackerRoot` | `TrackerConfigLoader.swift` | Top-level decoded Bible structure |
| `TrackerGroup` | `TrackerConfigLoader.swift` | One book with its chapter list |
| `BookTracker` | `ContentView.swift` | Runtime read/unread state for one book |
| `BookRenderState` | `GroupDetailView.swift` | Pre-computed layout info for the chapter grid |
| `BookYearPathState` | `GroupDetailView.swift` | Which chapters belong to today's year-plan |
| `YearPathSubset` | `YearPathLoader.swift` | A sub-segment of a chapter in the year path |
| `SuggestedReading` | `ContentView.swift` | Snapshot of today's recommended reading |
| `SuggestedReadingDayLock` | `ReadingDataBackup.swift` | Persisted anchor for the daily suggestion |
| `ReadingDataDocument` | `ReadingDataBackup.swift` | Codable JSON export/import payload |
| `ReadingDataImportMode` | `ReadingDataBackup.swift` | `.replace` or `.merge` |
| `ReadingDataTransferError` | `ReadingDataBackup.swift` | Typed errors for export/import failures |
| `AppTheme` | `ProfileSettings.swift` | Colour theme enum |
| `AppearanceMode` | `ProfileSettings.swift` | Light / dark / system enum |
| `AppLanguage` | `ProfileSettings.swift` | Language override enum |
| `ReadingStyle` | `ProfileSettings.swift` | Plan type enum (oneYear / free) |
