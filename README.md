# Engineering Portfolio

**Interactive frontend engineering, deterministic SVG geometry and automated quality checks**

A live bilingual engineering portfolio that uses a conceptual printed circuit board as a navigation interface.

[Open the live portfolio](https://noah.vmco.be/)

## Engineering challenge

The user can scroll through seven chapters or select a board component directly. The reading panel and board must retain stable geometry while the chapter content changes. The interface also supports keyboard navigation, reduced motion preferences, theme switching and a recruiter overview.

## Architecture

```mermaid
flowchart LR
    Input[Scroll or component selection] --> State[React chapter state]
    State --> Board[SVG circuit board]
    State --> Panel[Information panel]
    Preferences[Language and theme] --> State
    Data[Local content] --> Panel
    Source[Private application source] --> CI[Quality checks]
    CI --> Production[Containerised production release]
```

The application uses Next.js, React, TypeScript, CSS and SVG. It does not need a database or external API for its portfolio content.

## Code example

The included [trace generator](src/trace.mjs) is extracted from the private portfolio's circuit board component, with TypeScript annotations removed for execution as standalone JavaScript. It converts orthogonal point sequences into SVG paths with chamfered corners, while preserving the original endpoints. It is decorative geometry, not an electrical routing engine.

The original project uses the generator in a set of thirty decorative routes. The example uses synthetic coordinates only, without copying private application source, CV files or personal records.

Run the standalone tests with Node.js 22.

```bash
node --test tests/trace.test.mjs
```

## Verified production results

| Check | Result |
| --- | --- |
| Desktop and mobile Playwright tests | 42 of 42 passed |
| TypeScript and production build | Passed |
| Production dependency audit | No known vulnerabilities reported |
| Docker build and smoke test | Passed |
| Public endpoint checks | 7 of 7 expected responses |

The results refer to the 30 November 2026 production acceptance. The [validation notes](docs/validation.md) distinguish those checks from the standalone code example.

## Related project

[Infrastructure Lab Showcase](https://github.com/VanmNoah/infrastructure-lab-showcase) documents the hosting, delivery and monitoring architecture.

## Scope

This is a personal project developed iteratively with user directed design, implementation assistance and production validation. The complete application repository remains private. The public example does not reproduce the whole website or its deployment configuration.
