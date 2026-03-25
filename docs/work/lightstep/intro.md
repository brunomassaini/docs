---
sidebar_position: 1
---

# Lightsteps

<div style={{textAlign: 'center', margin: '1.5rem 0'}}>
  <img
    src="/img/lightstep-icon.png"
    alt="Lightsteps App Icon"
    style={{width: 120, borderRadius: 22, boxShadow: '0 4px 16px rgba(0,0,0,0.15)'}}
  />
</div>

**Lightsteps** is a native iOS app built with SwiftUI that helps you track your Bible reading journey. Whether you want to work through a structured one-year plan or read freely at your own pace, Lightsteps gives you a clear visual record of every chapter you complete — with themes, multilingual support, and a robust data backup system.

## What it does

- Guides you through a **365-day reading plan** covering the entire Bible
- Supports **Free Reading** mode — any book, any chapter, in any order
- Displays a **chapter tracking grid** with one square per chapter so you can see your progress at a glance
- Shows a **Suggested Reading banner** with today's assigned chapters and a "Mark as Read" action
- Tracks progress in three **rings**: total chapters, Hebrew-Aramaic Scriptures, and Christian Greek Scriptures
- Offers four **themes** (Ocean, Sunrise, Amethyst, System) with light/dark/system appearance modes
- Fully localised in **English and Brazilian Portuguese**
- Provides **export and import** of reading data as JSON, with merge or replace import modes

## In this documentation

| Page | What you'll find |
|---|---|
| [Features](./features) | Reading plans, tracking grid, suggested reading, progress rings |
| [Architecture](./architecture) | Tech stack, project structure, data flow, key types |
| [UI Components](./ui-components) | ContentView, GroupDetailView, ProfileSheetView, OnboardingView, ThemeBackgroundView |
| [Settings](./settings) | Themes, appearance modes, language options, reading styles |
| [Data Management](./data-management) | Export, import, merge vs replace, backfill mode, error handling |
