<div align="center">

# 🧠 → 🖥️

# Domain to UI

**From business spec to interface — through structured thinking, not guesswork.**

Two independent agent skills that turn product specifications into well-reasoned user interfaces by forcing the hard questions *before* pixels get pushed.

[![Skills](https://img.shields.io/badge/skills-2-blue?style=flat-square)](#-the-skills)
[![Framework](https://img.shields.io/badge/framework-agnostic-green?style=flat-square)](#-notes)
[![Output](https://img.shields.io/badge/output-Markdown%20%2B%20Mermaid-purple?style=flat-square)](#-notes)

</div>

---

## 💡 The Problem

You hand an AI agent a business spec and ask for a UI. What happens?

> Fields become forms. Entities become pages. Database tables become navigation items.
> The spec's *structure* leaks straight into the interface.

These skills break that pattern by inserting two deliberate reasoning steps between "here's the spec" and "build the screens."

## 🧩 The Skills

| | Skill | Question It Answers |
|---|---|---|
| 🏛️ | **[Domain Modeling](skills/domain-modelling/SKILL.md)** | *What are the business concepts, relationships, states, constraints, and rules?* |
| 🗺️ | **[Information Architecture](skills/information-architecture/SKILL.md)** | *What do users need to see, where, and in what order to accomplish their tasks?* |

They're separate because they solve different problems — and either can be used alone. Together, they form a pipeline:

```mermaid
flowchart LR
    A["📄 Product Spec"] --> B["🏛️ Domain Model"]
    B --> C["🗺️ Information Architecture"]
    C --> D["🎨 Visual Design"]
    D --> E["🔍 UI Audit"]

    style A fill:#1a1a2e,stroke:#e94560,color:#eee
    style B fill:#1a1a2e,stroke:#0f3460,color:#eee
    style C fill:#1a1a2e,stroke:#533483,color:#eee
    style D fill:#1a1a2e,stroke:#e94560,color:#eee
    style E fill:#1a1a2e,stroke:#16213e,color:#eee
```

## 🚀 Quickstart

### Global install (all projects)

```bash
mkdir -p ~/.agents/skills
cp -R skills/domain-modelling skills/information-architecture ~/.agents/skills/
```

### Project-scoped install (shared with teammates)

```bash
mkdir -p .agents/skills
cp -R /path/to/domain-to-ui/skills/domain-modelling .agents/skills/
cp -R /path/to/domain-to-ui/skills/information-architecture .agents/skills/
```

> [!TIP]
> Project scope is better when you want the whole team on the same workflow. Global scope is convenient for your personal cross-project toolkit.

## 🔄 Recommended Workflow

```mermaid
flowchart TD
    S["1️⃣ Read the spec"] --> DM["2️⃣ Run domain-modeling"]
    DM --> R["3️⃣ Review & resolve assumptions"]
    R --> IA["4️⃣ Run information-architecture"]
    IA --> FD["5️⃣ Hand off to frontend-design"]
    FD --> AU["6️⃣ Audit the rendered result"]

    style S fill:#0d1117,stroke:#58a6ff,color:#c9d1d9
    style DM fill:#0d1117,stroke:#58a6ff,color:#c9d1d9
    style R fill:#0d1117,stroke:#f85149,color:#c9d1d9
    style IA fill:#0d1117,stroke:#58a6ff,color:#c9d1d9
    style FD fill:#0d1117,stroke:#3fb950,color:#c9d1d9
    style AU fill:#0d1117,stroke:#3fb950,color:#c9d1d9
```

### Example prompt

```text
Given the product/business specification in this repository, use the domain-modeling
skill first to produce or update the domain model. Then use information-architecture
to produce a task-oriented information architecture based on that model. Do not
implement the UI until these artifacts are coherent. After that, use frontend-design
to build the prototype and the available UI audit skills to inspect the rendered result.
```

## 📂 Repo Structure

```
domain-to-ui/
├── skills/
│   ├── domain-modelling/
│   │   └── SKILL.md        ← Business concepts, entities, rules
│   └── information-architecture/
│       └── SKILL.md        ← User tasks, navigation, screen structure
└── README.md
```

## 📝 Notes

- **Framework-agnostic** — no Claude-specific tools, no vendor lock-in.
- **Markdown + Mermaid output** — agents adapt the output location to your repo's docs conventions.
- **Intentionally scoped** — these skills don't generate database schemas or prescribe visual styling. That's the next layer's job.

---

<div align="center">

*Spec → Model → Architecture → Interface*

**Stop letting data shape drive UI shape.**

</div>
