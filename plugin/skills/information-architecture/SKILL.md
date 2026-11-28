---
name: information-architecture
description: Turn a product/business specification and domain model into task-oriented information architecture for web, mobile, or desktop products. Use to define user goals, navigation, screen structure, content hierarchy, task flows, and visual representations of structured business information before visual styling or frontend implementation.
---

# Information Architecture

## Purpose

Organize product information and actions so users can find what they need, understand the current business state, make decisions, and complete tasks.

This skill bridges the business/domain model and the visual UI. It defines **what belongs where and why**. It does not choose the final visual style, write production frontend code, or blindly expose the underlying data schema.

## Core principle

**Design around user tasks and decisions, not around the document's headings, database tables, or the list of available fields.**

A specification describes the product. It is not a ready-made screen outline. A domain entity does not automatically deserve a page, a card, or a navigation item. A field does not automatically deserve a visible label.

## Inputs and dependencies

Use, where available:

- Product/business specification or PRD.
- Domain model, glossary, relationships, lifecycle states, and business rules.
- User roles, permissions, and organizational scopes.
- Platform and device context (web, mobile, tablet, desktop, field use, office use).
- Existing design system and product conventions.

If no domain model exists, first check whether the `domain-modeling` skill is available. Use it for non-trivial business domains. For a small feature, create only a lightweight provisional model and label assumptions. Do not invent missing business facts.

## Workflow

### 1. Identify users, contexts, and jobs

For each user role, identify:

- Their goals and responsibilities.
- The tasks they perform, in the language they use.
- Where and when they work (office, field, counter, on the move).
- Their device, input, connectivity, and interruption constraints.
- The decisions they need to make.
- The consequences of mistakes, delays, or missing information.

Do not treat an organization chart as a navigation tree. Roles matter because they have different tasks, permissions, and information needs—not because each role automatically needs a separate dashboard.

### 2. Rank tasks and decision needs

Prioritize tasks using evidence or clearly labeled estimates across:

- Frequency.
- Urgency and time sensitivity.
- Business impact or risk.
- User effort and complexity.
- Need for comparison, monitoring, or exception handling.

Separate primary operational tasks from occasional administration, reference lookup, analysis, and configuration. Do not make every requirement equally prominent.

### 3. Inventory information and actions

Start from business objects and workflows, then determine what users need to know or do about them.

For each relevant object, ask:

- Does the user need to find one record, compare many, monitor a collection, or understand a relationship?
- Which attributes support recognition, comparison, action, or a decision?
- Which attributes are only needed in a detail view, edit form, audit history, or advanced context?
- Which actions are available at collection level versus record level?
- Which lifecycle states and exceptions change what the user can do?
- What related objects or history must be reachable from this object?

Do not expose internal implementation names merely because they exist in the domain model. Use language users understand while preserving meaningful domain distinctions.

### 4. Build the navigation and content structure

Choose navigation based on user goals, object findability, and workflow continuity.

Consider the need for:

- A work queue or operational inbox.
- Collection/list views for scanning, filtering, sorting, and comparison.
- Detail views for one record and its related information.
- Create/edit flows for deliberate data entry.
- Activity or history views for traceability.
- Reports and analysis for trends or aggregate decisions.
- Reference/configuration areas for infrequent setup.

Use only the structures the product needs. Avoid a dashboard-first design when users primarily need to process a queue, maintain records, or execute a workflow. Avoid adding a navigation destination for every entity.

Produce a navigation tree with the intended audience and purpose of each major section. Distinguish global navigation, contextual navigation, tabs within a record, and in-page sections.

### 5. Define task flows

For each high-priority task, describe:

- Entry point and trigger.
- Required context and selected object.
- Main steps and decisions.
- Validation and business-rule feedback.
- Success outcome.
- Failure, empty, loading, permission-denied, and recovery paths.
- Where the user goes next or how they resume later.

Use Mermaid flowcharts for non-trivial workflows. Preserve domain lifecycle rules; the UI must not offer transitions that the domain model disallows.

### 6. Decide how information should be represented

Choose a representation that matches the cognitive task—not a generic card layout.

| Information/task shape | Candidate representation | Use when |
|---|---|---|
| Scan or compare many records | Table or dense list | Users need to compare attributes, sort, filter, or take row-level actions |
| Work moving through stages | Kanban/board or grouped queue | Status and movement between stages are central to the work |
| Time, sequence, dependencies | Timeline, calendar, or Gantt-style view | Order, duration, deadlines, or dependency matter |
| Quantities, trends, variance | Chart with contextual values | Users need to understand change, distribution, target, or deviation |
| Geographic distribution | Map paired with a list/detail | Location changes the decision or action |
| Parent-child or part-whole relationships | Tree, nested list, or structured detail | Hierarchy or containment matters to the task |
| One record with many related facets | Record detail with sections/tabs | Users need a coherent view of one object and its context |
| Ordered operational exceptions | Prioritized queue | Users need to resolve the most urgent or consequential items first |
| A small number of critical states | Status indicator/badge | The state must be recognized quickly and has a defined meaning |
| A few high-level performance signals | KPI summary | The measure directly supports a decision and has a clear definition |

These are options, not mandatory prescriptions. A chart is not automatically better than a table; choose based on the user task, precision needs, data volume, and comparison requirements.

### 7. Establish information hierarchy and progressive disclosure

For every screen, classify information as:

- **Primary:** Needed immediately to understand the screen or complete its main task.
- **Secondary:** Helpful context that supports the task.
- **On demand:** Details needed occasionally, in a drill-down, expandable section, tooltip, history, or advanced view.
- **System/internal:** Not user-facing unless there is a specific operational reason.

Use progressive disclosure without hiding information users need to act safely. Keep critical status, blockers, deadlines, ownership, and consequences visible when they affect the current decision.

Avoid:

- A card for every entity or attribute.
- Repeating the same value in multiple places without a clear reason.
- Paragraphs that describe information better communicated as a table, timeline, chart, or status.
- Decorative KPI collections with no decision purpose.
- Huge forms that expose every field at once.
- Excessively sparse layouts that force users to open records one by one just to compare them.
- Text-heavy dashboard tiles that merely restate the specification.

### 8. Define screen responsibilities

For each proposed screen, specify:

- Screen name and purpose.
- Primary user/role and access scope.
- Main user task and decision.
- Entry points.
- Primary business object or collection.
- Information visible by default and why.
- Chosen visual representation and rationale.
- Primary and secondary actions.
- Related objects and navigation paths.
- Important states: loading, empty, error, success, disabled, permission-denied, and exceptional business states.
- Responsive/adaptive behavior where relevant.

A screen should have a coherent job. Split it when it combines unrelated tasks or mental models; combine it when users need the information together to complete one task.

### 9. Respect roles, permissions, and scope

Show users only the information and actions appropriate to their role and data scope. Decide whether a restriction should result in hidden navigation, disabled action with an explanation, read-only data, or an explicit access-denied state. Do not invent permission rules; mark unresolved policy questions.

### 10. Validate the architecture against real scenarios

Walk through representative scenarios from the specification:

- A normal, frequent task.
- A high-impact or time-critical task.
- An exception or blocked workflow.
- A search/find/compare task.
- A task that crosses related business objects.
- A task performed on the smallest supported viewport or most constrained device.

Check that users can find the right starting point, understand the current state, see the information needed for a decision, perform valid actions, and recover from errors.

## Required output

Create or update `docs/product/information-architecture.md` when the repository has a documentation convention. Otherwise use its existing product/design documentation location. Do not create duplicate documentation trees unnecessarily.

Use this structure, omitting sections that genuinely do not apply:

1. **Goals and scope** — platform, users, and product area covered.
2. **User roles and contexts** — tasks, device/environment constraints, permissions.
3. **Priority tasks and decisions** — ranked by frequency, urgency, impact, and evidence.
4. **Information inventory** — objects, collections, attributes, actions, relationships, and lifecycle information users need.
5. **Navigation model** — navigation tree and rationale.
6. **Task flows** — Mermaid diagrams or concise step sequences, including exception paths.
7. **Screen inventory** — screen purpose, user, task, entry point, content, actions, and states.
8. **Visual representation map** — information/task → chosen representation → rationale.
9. **Information hierarchy** — primary, secondary, on-demand, and internal information.
10. **Responsive and accessibility considerations** — only where relevant to the target platform.
11. **Open questions and assumptions** — prioritized by user/business impact.
12. **Traceability** — links from screens and tasks to domain concepts and source requirements.

## Handoff to Visual UI Design

Give the visual design/implementation skill enough information to design without guessing:

- Navigation hierarchy.
- Screen responsibilities and user tasks.
- Screen-level content hierarchy.
- Chosen data visualization and interaction patterns.
- Important actions and lifecycle states.
- Empty, loading, error, success, and permission states.
- Responsive constraints and accessibility requirements.

Do not prescribe colors, typography, decorative styling, or a specific component library unless the user asks for a design system or the project already has one.

## Completion criteria

The architecture is complete when every important task has a clear entry point and flow, every screen has one coherent responsibility, key domain relationships are navigable, and the information is represented in a way suited to the user's actual task—not merely copied from the specification.
