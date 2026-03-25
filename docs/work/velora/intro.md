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

## ChatGPT 5.4 Pro Feedback

```mermaid
flowchart LR
    PMS[Snapshot do PMS<br/>check-ins, check-outs, status dos quartos] --> BASE[Base operacional do dia]
    MAP[Cadastro de quartos / mappings] --> ENR[Enriquecimento e regras]
    HIST[Histórico de limpeza / regras de enxoval] --> ENR
    BASE --> ENR[Enriquecimento e regras<br/>tipo de serviço, prioridade,<br/>enxoval limpo e sujo, complexidade]
    ESC[Escala e disponibilidade<br/>das camareiras] --> PLAN[Planejamento e distribuição]
    ENR --> PLAN
    PLAN --> SUP[Visão da supervisão]
    PLAN --> CAM[Lista por camareira<br/>tela, PDF ou impresso]
    PLAN --> LAV[Resumo da lavanderia<br/>e preparo de carrinhos]
    CAM --> EXEC[Execução do dia]
    LAV --> EXEC
    EXEC --> REG[Registro do realizado<br/>conclusão, exceções, comentários]
    REG --> HISTOUT[Atualização do histórico]
    REG --> PMSOUT[Atualização operacional]
```

The current diagram captures the operational intent well, but it is more tied to the current tooling than to the actual business flow. As a result, it feels more complex than necessary and gives too much importance to Excel, file formats, PowerQuery, PDF generation, and printing steps. For the next iteration, I would recommend rewriting the diagram so that it represents the flow of information and operational decisions, not the mechanics of the tool being used today.

At a business level, the process is actually solving a clear and consistent problem: gathering the hotel’s daily room status, enriching that information with operational rules and history, assigning work to housekeepers based on availability and context, and then distributing the final plan for execution. That core logic is solid and should remain unchanged. What should change is the way the flow is represented, so that the diagram reflects stable business stages instead of temporary implementation details.

A major simplification would be to collapse the multiple ingestion and conversion steps into a single stage that represents “capturing the daily operational data.” Today the diagram explicitly calls out xls checkouts, csv checkins, pdf room list, storage, refreshes, and merges. These are all technical ways of assembling the same input. In the simplified version, this should appear as one consolidated step where data from the PMS is brought into a single daily operational base. This keeps the same demand covered, but removes unnecessary noise and makes the process independent of the current file-based solution.

The next improvement would be to replace technical labels such as “milestone 1,” “milestone 2,” and “excel final interativo” with business-oriented names. These labels currently describe processing checkpoints in the spreadsheet workflow, but they do not clearly communicate what the process is producing. A better approach would be to describe those stages as “daily operational base,” “enriched operational base,” and “daily execution plan.” That makes the diagram much easier to understand for both business and technical audiences and will help later when converting the flow into APIs or services.

Another important adjustment is to make the enrichment stage more explicit and centralized. Right now, room mappings, cleaning history, enxoval rules, and new calculated columns appear somewhat fragmented. These should be represented as a single transformation stage where the raw room data is enriched with supporting data and business rules. This is the point where the process determines service type, room priority, linen requirements, operational complexity, and any other derived information needed for planning. Grouping this logic together will make the diagram cleaner and also expose a much clearer domain model for future automation.

The planning stage should also be shown more clearly as a decision point rather than as a spreadsheet interaction. The real business activity here is not “sending the interactive Excel to the user,” but rather matching room demand with the scale and availability of the housekeepers and assigning work accordingly. The diagram would benefit from making that the central step: planning and distributing the workload based on geography, room type, service type, priority, and team capacity. This is one of the most important parts of the flow, so it should stand out as an operational decision layer rather than as an output of the tool.

The outputs of the process should also be reframed. Today, PDF formatting, printing, laundry preparation, and physical distribution appear as if they are the main continuation of the process. In reality, these are just different views of the same daily plan. It would be much simpler to show one publication step from which multiple outputs are generated: a supervisor view, a housekeeper task list, and a laundry summary. Whether these outputs are interactive, printed, exported as PDF, or eventually sent through APIs should be treated as delivery channels, not separate business transformations.

The laundry component should be repositioned slightly in the logic of the diagram. It should not appear only after printing, because operationally it is consuming the same daily plan that is used to assign room tasks. The summary of linen demand and service preparation should be generated directly from the assignment plan. This makes the dependency clearer and avoids the impression that the laundry process is downstream of document formatting rather than downstream of planning.

The feedback loop at the end of the process is valuable and should be preserved, but simplified. The current diagram shows manual confirmation, notes in the spreadsheet, PMS updates, and historical cleaning records in a somewhat scattered way. A cleaner representation would show a single execution-recording stage in which completion, exceptions, and observations are captured. From that point, the information should update two things: the operational status for the current day and the cleaning history for future planning. This preserves exactly the same needs while making the end-to-end cycle much more understandable.

Overall, I would recommend that the revised diagram be reorganized into six major stages: capture daily operational data, consolidate into a single daily base, enrich with business rules and history, plan and assign work, publish operational outputs, and record execution to update history. This would preserve the full functional intent of the current process, but remove redundancies, eliminate tool bias, and make the flow much more adaptable to a future API-driven architecture.
