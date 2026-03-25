---
sidebar_position: 6
---

# Data Management

Reading progress is stored locally in `UserDefaults`. Lightsteps provides first-class export and import so you can back up your data, migrate to a new device, or merge reading records from two separate devices.

---

## Export

**Where:** "Export Reading Data" button in `ProfileSheetView`

### Flow

1. The export button calls `onPrepareReadingDataExport()` on `ContentView`
2. `ContentView` collects all reading-related UserDefaults keys into a `ReadingDataDocument`:
   - Tracker chapter selections (read/unread state per book)
   - Split-unit selections
   - Chapter log entries (timestamped history)
   - Day-lock data (`SuggestedReadingDayLock`)
3. The document is serialised to JSON
4. On success: a system share sheet presents the `.json` file — you can save it to Files, send via AirDrop, email it, etc.
5. On failure: a `ReadingDataTransferError` is presented to the user

### Output format

A versioned JSON object. The `version` field exists to allow format migrations in future app releases.

```json
{
  "version": 1,
  "selections": { ... },
  "splitUnits": { ... },
  "chapterLog": [ ... ],
  "dayLock": { ... }
}
```

---

## Import

**Where:** "Import Reading Data" button in `ProfileSheetView`

### Flow

1. A document picker opens, filtered to JSON files
2. The chosen file is decoded into a `ReadingDataDocument`
3. A confirmation sheet asks you to choose an **import mode** (see below)
4. `onImportReadingData(document, mode)` is called with the decoded document and chosen mode
5. `ContentView` applies the data and refreshes the UI

### Import Modes (`ReadingDataImportMode`)

| Mode | Behaviour |
|---|---|
| `.replace` | Clears **all** existing reading data, then writes every record from the imported file |
| `.merge` | Keeps existing data; adds imported records only where no local record already exists |

Use **replace** when you want to restore a backup and start fresh from it.
Use **merge** when you have been reading on two devices and want to combine both histories without losing progress from either.

---

## Backfill Mode

Backfill is a specialised merge variant for the one-year plan. When enabled, the import logic walks the year-plan schedule day by day and marks chapters as read for any days *before today* that are present in the imported file but absent locally. This is useful if you have an older backup and want to retroactively fill in the days you tracked on another device.

The backfill toggle is exposed in `ProfileSheetView` alongside the standard import controls.

---

## Error Handling (`ReadingDataTransferError`)

| Error | Situation |
|---|---|
| `exportUnavailable` | The source data in UserDefaults could not be read |
| `exportFailed` | JSON serialisation of `ReadingDataDocument` failed |
| `importUnavailable` | The document picker returned no usable file URL |
| `importFailed` | The selected file could not be decoded as `ReadingDataDocument` |
| `unsupportedVersion(Int)` | The file's `version` value is higher than this build supports |

All errors surface as an alert in `ProfileSheetView` with a human-readable description.

---

## Reset

A **"Reset Reading Data"** destructive action in `ProfileSheetView` calls `onResetReading()`. This clears all tracker-related UserDefaults keys and resets the in-memory state in `ContentView`, returning the app to a clean slate. A confirmation alert is shown before the reset is applied.
