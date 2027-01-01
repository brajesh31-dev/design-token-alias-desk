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

Independent synchronous fixed-point propagation checks every 8^5 assignment (32,768 graphs / 163,840 resolutions) including cycle chains and self references. Eight hosted Chromium journeys across four widths and both motion settings inspect actual computed colors of all five swatches, headline and panel; edit/reference cycles, keyboard/touch, undo/reset, archive navigation readiness, local GET-only and overflow. The actual [Pages workflow 53184624309](https://github.com/brajesh31-dev/design-token-alias-desk/actions/runs/53184624309) passed both model suites and eight browser journeys on source commit `071a3e7b67d073a0f954a456e74b25b6d006d1c7`. [CodeQL](https://github.com/brajesh31-dev/design-token-alias-desk/actions/runs/53184624275) analyzed JavaScript/TypeScript and Actions successfully. See [verification evidence](docs/TESTING.md).

## Scope

Original fictional color proof. No comprehensive CSS conformance or accessibility certification, uploads, analytics, persistence or external submission. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).

## Open the design proof

[Live editable token desk](https://brajesh31-dev.github.io/design-token-alias-desk/bench.html) · [Original proof archive](https://brajesh31-dev.github.io/design-token-alias-desk/work.html)

The page is an ivory editorial sheet with an integrated horizontal control strip, a framed color specimen below, and a printed dependency table. The headline, panel and independent swatches use actual browser-computed colors. The model reports what it expects; the browser consumes the real custom property.

1. Editorial starts with title pointing to ink (navy) and panel pointing to paper (gold); all five names resolve.
2. Select title and assign the accent alias. The draft changes, but the proof remains navy until Apply. After Apply, the headline uses the coral accent, and the receipt records the alias chain and its terminal literal.
3. Select accent, assign title, and Apply. These two tokens now form a cycle. The receipt reports two unresolved names; both corresponding computed custom properties are empty/invalid, and the actual headline and swatches consume the fixed neutral fallback rather than a stale color.
4. Point panel to title and Apply. Panel is not itself in the two-node cycle, but its dependency reaches the cycle and it also uses the neutral fallback. The receipt shows three unresolved names.
5. Undo the panel edit to restore the gold panel while retaining the two-token cycle. Reset restores the original Editorial graph, all five resolved names, and the navy headline on gold. Other archive proofs show a longer valid chain and a self-reference.

## Practical model boundaries

The graph contains exactly five predefined names and eight permitted assignments for each. The interface cannot create arbitrary property names, CSS declarations, selectors, external resources or expressions. The path receipt explains terminal colors and repeated names; it is an educational model of this fixed one-element custom-property scope rather than a full CSS cascade engine. The neutral fallback is intentionally visible, but this proof is not a color-contrast or accessibility certification. Labels and text receipts complement color swatches.

All color values and rules are local, fictional design examples. The app sends no input anywhere, stores no graph after refresh, and does not import other stylesheets or run user code. The runtime consists of original source and artwork without a third-party library.

## Repository map

| Path | Purpose |
| --- | --- |
| `site/model.mjs` | Bounded token graph, alias resolution and safe fixed declarations |
| `site/app.mjs` | Draft/applied graph, Undo and native property rendering |
| `site/bench.html` | Native token form, live proof and resolution table |
| `site/work.html` | Illustrated original preset archive |
| `site/art/` | Seven original vector assets including the mark |
| `tests/model.test.mjs` | Exhaustive independent graph oracle |
| `tests/browser.cjs` | Actual browser-computed color and interaction checks |

[Accessibility](docs/ACCESSIBILITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Notice](NOTICE.md)
