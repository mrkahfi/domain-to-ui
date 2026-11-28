# Domain Modeling + Information Architecture skills

Two independent Agent Skills designed to work together when turning product or business specifications into interfaces.

## Why two skills?

- `domain-modeling` establishes the business concepts, relationships, lifecycle states, constraints, and rules.
- `information-architecture` turns those concepts into user tasks, navigation, screen responsibilities, task flows, and appropriate visual representations.

They are separate because they answer different questions and can be used independently. For UI work based on a non-trivial business specification, run them in sequence:

1. Read the specification and run `domain-modeling`.
2. Review/resolve important assumptions in the domain model.
3. Run `information-architecture` using the domain model and user roles.
4. Hand the IA output to `frontend-design` (or another visual UI implementation skill).
5. Run the existing UI audit skills against the rendered result.

## Contents

```text
domain-modeling-information-architecture/
├── domain-modeling/SKILL.md
├── information-architecture/SKILL.md
└── README.md
```

## Install globally for agents that read `~/.agents/skills`

From the directory containing the extracted folders:

```bash
mkdir -p ~/.agents/skills
cp -R domain-modeling information-architecture ~/.agents/skills/
```

This installs both skills globally for compatible agents that scan `~/.agents/skills`.

## Install for one project instead

From the project root:

```bash
mkdir -p .agents/skills
cp -R /path/to/extracted/domain-modeling-information-architecture/domain-modeling .agents/skills/
cp -R /path/to/extracted/domain-modeling-information-architecture/information-architecture .agents/skills/
```

Use the project-specific skill path supported by your agent if it differs. Project scope is usually preferable when you want teammates to share the same product workflow; global scope is convenient for your personal cross-project toolkit.

## Suggested invocation

```text
Given the product/business specification in this repository, use the domain-modeling
skill first to produce or update the domain model. Then use information-architecture
to produce a task-oriented information architecture based on that model. Do not
implement the UI until these artifacts are coherent. After that, use frontend-design
to build the prototype and the available UI audit skills to inspect the rendered result.
```

## Notes

- These skills are framework-agnostic and do not require Claude-specific tools.
- They produce Markdown artifacts and Mermaid diagrams; an agent can adapt the output location to the repository's documentation conventions.
- They intentionally do not generate database schemas or prescribe visual styling.
