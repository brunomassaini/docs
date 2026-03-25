---
sidebar_position: 1
---

# Velora

Velora explores an operational workflow for housekeeping planning, room assignment, and laundry coordination. The initial direction came from process-mapping sessions focused on how to turn fragmented hotel operations into a structured, trackable execution flow.

## What This Process Is

This process is an operational planning flow for hotel housekeeping. Its purpose is to take raw daily inputs from the property management system, combine them with room-mapping and cleaning-history data, and transform that information into a clear execution plan for the housekeeping and laundry teams.

At a practical level, the process connects three layers of work that usually live in separate places: occupancy events such as check-ins and checkouts, internal room and service rules, and the real availability of the team that will execute the work. The goal is to move from scattered exports and manual coordination toward one consolidated operational view.

## What It Is Trying To Accomplish

The main objective is to make daily room operations predictable, assignable, and easier to execute. Instead of forcing supervisors to interpret multiple files and manually prepare tasks, the process is designed to:

- consolidate the day’s operational data into one reliable planning base
- identify what service each room needs
- estimate supporting needs such as clean and dirty linen flow
- validate workforce availability before tasks are assigned
- produce a structured assignment output for housekeepers and laundry coordination

This reduces ambiguity at the start of the shift and gives the operation a more repeatable way to decide who should do what, in which area, and with which materials.

## Expected Outcome

By the end of the process, the expected outcome is a ready-to-execute daily plan. That means the operation should have a validated room assignment list, service distribution by housekeeper, supporting laundry and linen information, and a printable artifact that can be used immediately by the team on the floor.

The broader expected outcome is operational consistency. Supervisors should spend less time assembling information by hand, housekeepers should begin the shift with clearer instructions, the laundry team should be better prepared for the day’s load, and the operation should capture feedback back into history so that planning improves over time.

## Initial Brainstorming

The diagram below is the outcome of a couple of process-mapping sessions. It captures how operational data starts in the property management system, gets normalized and enriched, and then becomes an actionable assignment flow for the housekeeping team.

![Velora brainstorming flow](/img/velora-brainstorming-flow.png)

### What Was Mapped

The flow starts with exports from the PMS (`Desbravador`). Three operational inputs are extracted for the day: expected checkouts, the governance status list in PDF form, and expected check-ins. Those files are first dropped into a storage layer so they can be processed together instead of remaining scattered across different formats and teams.

From there, the mapping shows a normalization stage. The exported files are converted into compatible spreadsheet formats, refreshed in the system, and merged into a first consolidated milestone. After that, a room-mapping table is imported so the operational data can be connected to the physical structure of the property. That produces a second milestone where room status and room mapping are combined in a single working dataset.

The next stage introduces operational enrichment. A historical cleaning database is loaded and merged so the system can reason not only about today’s occupancy events, but also about prior cleaning context. At that point, the flow adds new columns to identify what linen is needed and what linen is expected to come back dirty, which is critical for downstream laundry preparation and room turnover planning.

The mapped process then moves into an interactive planning step for the user. A final working sheet is generated, housekeeping availability is validated, and room assignments are created for each housekeeper. The diagram notes that this assignment logic considers the type of service required, room grouping, and current operational constraints such as floor or block distribution, as well as cases where cleaning time may vary because of automation or room condition.

After assignment, the process produces a printable PDF for execution. The mapped output includes operational details such as date, responsible person, room list, quantities by service type, linen requirements, dirty-linen counts, and observations like whether a room has a reservation, checkout, or both. That PDF becomes the execution artifact used by the team.

The final part of the flow covers physical execution and feedback. Tasks are printed for the housekeepers, the printouts are taken to the laundry area, carts are prepared together with the laundry lead, and the housekeepers start their shift with everything organized. During the day, the model also captures feedback loops where completed work, observations, and comments are recorded back into a spreadsheet and then fed into the cleaning-history database, allowing future planning to improve over time.
