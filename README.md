<div align="center">

# 🧠 → 🖥️

# Domain to UI

**From business spec to interface — through structured thinking, not guesswork.**

Two independent agent skills that turn product specifications into well-reasoned user interfaces by forcing the hard questions *before* pixels get pushed.

[![npm](https://img.shields.io/npm/v/domain-to-ui?style=flat-square&color=cb3837)](https://www.npmjs.com/package/domain-to-ui)
[![Skills](https://img.shields.io/badge/skills-2-blue?style=flat-square)](#-the-skills)
[![Framework](https://img.shields.io/badge/framework-agnostic-green?style=flat-square)](#-notes)
[![Output](https://img.shields.io/badge/output-Markdown%20%2B%20Mermaid-purple?style=flat-square)](#-notes)

```bash
npx domain-to-ui install
```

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

## 🚀 Install

### Via `npx` — works with any agent

```bash
# Install to ~/.agents/skills (Claude Code, Codex, Cursor, any agent that scans this path)
npx domain-to-ui install

# Install to ~/.gemini/config/skills (Antigravity / AGY)
npx domain-to-ui install --agy

# Install into the current project only
npx domain-to-ui install --project

# See all targets and whether skills are already installed
npx domain-to-ui list
```

### Via Antigravity plugin

Copy the `plugin/` directory into your AGY config:

```bash
cp -R plugin ~/.gemini/config/plugins/domain-to-ui
```

Then find it in **Customizations** and enable it. Both skills are immediately active.

### Manual copy

```bash
# Global (~/.agents/skills — most agents scan this)
cp -R skills/domain-modelling skills/information-architecture ~/.agents/skills/

# Project-scoped (shared with teammates via .agents/skills/)
mkdir -p .agents/skills
cp -R skills/domain-modelling skills/information-architecture .agents/skills/
```

> [!TIP]
> `npx install --agy` and the plugin copy both write to Antigravity's config. Use whichever fits your workflow; don't do both.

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
├── bin/
│   └── cli.js                    ← npx installer
├── plugin/
│   ├── plugin.json               ← Antigravity plugin manifest
│   └── skills/
│       ├── domain-modelling/SKILL.md
│       └── information-architecture/SKILL.md
├── skills/
│   ├── domain-modelling/
│   │   └── SKILL.md              ← Business concepts, entities, rules
│   └── information-architecture/
│       └── SKILL.md              ← User tasks, navigation, screen structure
├── package.json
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
