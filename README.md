# Design Token Alias Desk

An original fictional editorial proof desk with a real, bounded token dependency graph and actual browser CSS custom-property resolution.

![Original named color proof](site/art/cover.svg)

## Interaction

Five token names: ink, paper, accent, title, panel. Each may reference one of three literal colors (navy, gold, coral) or any one of the five tokens, including itself. Select a token and change its draft assignment. Apply changes the actual native CSS declarations on the preview element; Undo restores up to 20 prior graphs; Reset restores Editorial.

| Preset | Token relationship |
| --- | --- |
| Editorial | Title→ink, panel→paper |
| Chain | Panel→title→accent→paper |
| Cycle | Title→accent→title, panel dependent |
| Self | Accent→accent, panel dependent |

## Model and browser

```mermaid
flowchart LR
 A[Controlled draft] --> B[Apply]
 B --> C[Resolve reference chain]
 C --> D[Literal or cycle]
 B --> E[Actual CSS variable definitions]
 E --> F[Inherited computed custom properties]
 F --> G[Actual swatches and headline]
 D --> H[Expected receipt]
```

Follow each alias to a terminal literal or repeated name. All definitions live on one preview element; a cycle invalidates the computed custom property and consuming var() uses the explicit neutral fallback. A dependent chain also becomes invalid. The separate table gives expected resolution, literal path, state and consumption color. The swatches, title and panel are actual native CSS, not simulated paint.

Only fixed names and palette assignments are accepted. No arbitrary CSS, selector input, expression evaluation, URLs or script.

## Verify

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

Independent synchronous fixed-point propagation checks every 8^5 assignment (32,768 graphs / 163,840 resolutions) including cycle chains and self references. Eight hosted Chromium journeys across four widths and both motion settings inspect actual computed colors of all five swatches, headline and panel; edit/reference cycles, keyboard/touch, undo/reset, archive navigation readiness, local GET-only and overflow. Hosted pending.

## Scope

Original fictional color proof. No comprehensive CSS conformance or accessibility certification, uploads, analytics, persistence or external submission. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).
