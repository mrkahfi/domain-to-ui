---
name: domain-modeling
description: Build a business-domain model from PRDs, BRDs, product specs, process descriptions, and stakeholder notes. Use before UI or information-architecture design when the agent needs to identify business concepts, entities, relationships, rules, lifecycle states, workflows, roles, or unresolved domain assumptions. Keep the model business-oriented rather than jumping to database tables or screens.
---

# Domain Modeling

## Purpose

Convert a product or business specification into an explicit model of the business domain. Establish what concepts exist, what they mean, how they relate, what can happen to them, and which rules must remain true.

The model is an understanding layer between requirements and design/implementation. It is **not** a UI specification, database schema, API design, or class diagram unless the user explicitly asks for those outputs.

## Core rules

1. **Model the business, not the wording.** A noun in a document is not automatically an entity. Determine whether it is a meaningful business concept, attribute, value object, role, event, state, rule, or merely explanatory text.
2. **Do not turn every attribute into a screen element.** This skill produces a domain model. Information Architecture decides what users need to see and where.
3. **Separate evidence from inference.** Mark each important statement as `Specified`, `Inferred`, or `Open question`. Never present an inference as a confirmed business rule.
4. **Preserve the source vocabulary.** Record synonyms, overloaded terms, and disagreements. Recommend a canonical term, but do not silently erase meaningful distinctions.
5. **Model only as deeply as the problem requires.** Use lightweight entity/relationship and lifecycle models for straightforward products. Use bounded contexts, aggregates, domain events, and invariants when complexity justifies them. Do not force tactical Domain-Driven Design terminology onto a simple CRUD workflow.
6. **Do not assume implementation choices.** A business relationship is not automatically a foreign key; a business event is not automatically a message-bus event; an aggregate is not automatically a database transaction boundary.
7. **Make uncertainty visible.** Prefer a short list of consequential open questions to invented detail.

## Workflow

### 1. Read and classify the source

Read the relevant specification end to end before modeling. Identify:

- Business goals and scope.
- Actors, stakeholder roles, and external parties.
- Business capabilities and major processes.
- Important business objects and records.
- Rules, constraints, calculations, and approval conditions.
- Lifecycle states, events, exceptions, and handoffs.
- Reporting measures and the meanings behind them.
- Explicit exclusions and unresolved decisions.

Keep source references when available (section, heading, page, or quoted term) so the model can be traced back to the specification.

Classify findings as:

- **Specified** — directly stated in the source.
- **Inferred** — a reasonable interpretation needed to make the model coherent.
- **Open** — cannot be resolved from available evidence.

### 2. Establish the language

Create a glossary for domain terms that matter to product behavior.

For each term, capture:

| Field | Meaning |
|---|---|
| Canonical term | Preferred name used in the model |
| Definition | Meaning in this business, not a generic dictionary definition |
| Synonyms | Other terms found in the source or used by stakeholders |
| Notes | Ambiguity, boundary, or source reference |
| Confidence | Specified, inferred, or open |

Watch for overloaded words. For example, `product`, `item`, `menu item`, and `ingredient` may represent different concepts in an F&B system. Do not merge them merely because they sound similar.

### 3. Identify domain concepts

Classify each important concept into the most useful category:

- **Entity:** Has identity and continuity over time (for example, Project, Outlet, Purchase Order).
- **Value object:** Described by its values and normally has no independent identity (for example, Money, Address, Date Range).
- **Reference data:** A controlled set of classifications (for example, Unit of Measure, Expense Category).
- **Role/actor:** A person, team, organization, or external system participating in the domain.
- **Event:** Something meaningful that happened (for example, Stock Received, Shift Closed, Invoice Approved).
- **State:** A condition in an entity's lifecycle (for example, Draft, Approved, Paid).
- **Business rule/invariant:** A condition that must hold or a constraint on an action.
- **Derived measure:** A value calculated from other facts (for example, remaining budget, gross margin, stock on hand).

Do not create separate entities for every label, status, UI widget, or database-looking field.

### 4. Define entities and relationships

For each core entity, record:

- Purpose and business meaning.
- Identity (what makes one instance distinct, if known).
- Important attributes and why they matter.
- Lifecycle, if it changes state.
- Ownership or organizational scope (for example, HQ, outlet, project, site).
- Relationships to other concepts.

For each relationship, define:

- What the relationship means in business language.
- Cardinality where evidence permits (`1`, `0..1`, `0..*`, `1..*`).
- Direction or ownership where meaningful.
- Important constraints and exceptions.

Use Mermaid `erDiagram` when it clarifies the model. Label relationships with business meaning. Do not imply unknown cardinalities; mark them as open questions.

### 5. Model lifecycle and behavior

For entities with meaningful lifecycle behavior, define:

- States and their meanings.
- Allowed transitions.
- Triggering action or event.
- Preconditions/guards.
- Actor authorized to perform the transition, if known.
- Side effects or downstream consequences.
- Invalid or exceptional transitions.

Use a Mermaid `stateDiagram-v2` when a lifecycle has enough complexity to benefit from a diagram. A list is sufficient for simple cases.

### 6. Capture business rules and calculations

Write rules so they are testable. Avoid vague statements such as "stock should be accurate".

Prefer:

- Rule: A sale cannot be completed when the outlet's available stock is insufficient.
- Scope: Applies per outlet and per stock-controlled ingredient.
- Condition: Available quantity is lower than requested quantity.
- Outcome: Block checkout and explain which ingredient is insufficient.
- Confidence: Specified / inferred / open.

For calculations, define the formula, units, inclusion/exclusion rules, rounding, and timing when known. Distinguish a stored fact from a derived value. Do not invent formulas when the spec is silent.

### 7. Model workflows and boundaries

Describe important business workflows as sequences of meaningful domain actions and events, not as UI click paths. Capture normal flow, decision points, exceptions, and handoffs.

If the product has clearly separable business areas, identify candidate bounded contexts and explain their responsibilities and interactions. Only introduce bounded contexts when they clarify ownership or language boundaries.

### 8. Identify roles and business permissions

Record which roles participate in which actions and which data scopes they can access. Distinguish:

- Who performs an action.
- Which business object they may act on.
- Under which scope (organization, outlet, project, site, etc.).
- Which approval or separation-of-duty rules apply.

Do not infer a complete authorization policy from job titles alone.

### 9. Validate the model

Check that:

- Every important business process refers to modeled concepts.
- Every important entity has a clear purpose and identity.
- Relationships and cardinalities are plausible and evidence-based.
- Lifecycle states and transitions do not contradict business rules.
- Derived measures have defined meanings or are marked unresolved.
- Similar terms are consistently distinguished.
- No implementation or UI detail has accidentally been mistaken for a business concept.
- Inferences and open questions are visible.

## Required output

Create or update `docs/product/domain-model.md` when the repository has a documentation convention. Otherwise use the project's existing product/design documentation location. Do not create duplicate documentation trees if a suitable location already exists.

Use this structure, omitting sections that genuinely do not apply:

1. **Purpose and scope** — what part of the business is modeled.
2. **Model summary** — concise explanation of how the domain works.
3. **Glossary** — canonical terms, definitions, synonyms, confidence.
4. **Actors and roles** — participants and their business responsibilities.
5. **Domain concepts** — entities, value objects, reference data, events, and derived measures.
6. **Relationships** — relationship table and, where useful, Mermaid ER diagram.
7. **Lifecycle models** — states, transitions, and guards.
8. **Business rules and invariants** — numbered, testable statements.
9. **Business workflows** — key sequences and exceptions.
10. **Boundaries** — candidate subdomains/contexts if warranted.
11. **Open questions and assumptions** — prioritized by impact.
12. **Source traceability** — where important statements came from, when available.

## Handoff to Information Architecture

The domain model should give the next design step a stable description of:

- The important business objects and their relationships.
- The actions users or systems can perform.
- Lifecycle states and meaningful transitions.
- Business constraints and derived measures.
- Roles and data ownership/scope.
- Uncertainties that could affect navigation or screen behavior.

Do **not** prescribe a screen for every entity. Information Architecture must derive screens from user tasks, decision needs, and operational workflows.

## Completion criteria

The work is complete when another agent can explain the business concepts, relationships, rules, and lifecycle without rereading the entire source document—and can distinguish what is known from what remains uncertain.
