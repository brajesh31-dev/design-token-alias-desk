# Test strategy

Independent synchronous propagation enumerates all 32,768 fixed graphs and 163,840 token resolutions, verifying chains ending at literals or repeats, plus invalid options. Eight hosted Chromium journeys assert actual inherited var() computed colors for all swatches and editorial title/panel, draft state, two-token cycle and dependent fallback, undo/reset, archive self-cycle, local GET-only and overflow. 

## Verified evidence — 2027-01-01 UTC

Source tested: `071a3e7b67d073a0f954a456e74b25b6d006d1c7`.

| Gate | Observed result |
| --- | --- |
| [Pages workflow](https://github.com/brajesh31-dev/design-token-alias-desk/actions/runs/53184624309) | Passed; verify job 164695913238, deploy job 164696031684 |
| Model suites | Two passed, zero failures |
| Browser journeys | Eight passed, four viewport widths × both motion preferences |
| [CodeQL](https://github.com/brajesh31-dev/design-token-alias-desk/actions/runs/53184624275) | JavaScript/TypeScript and Actions analyses passed and uploaded |
| Additional independent graph oracle | All 32,768 graphs, 983,040 assertions covering reachability, terminal colors, cycles, chain integrity and exact controlled declaration strings |

The supplementary oracle constructed reachability masks separately from the runtime's path traversal and compared every fixed graph's resolved value and reason. It checked terminal literals, repeated-name cycle paths and safe predefined declarations. This verifies the bounded graph, not arbitrary CSS behavior.

## Actual deployed interaction

The public browser showed zero unresolved names, title RGB(33,52,76) and panel RGB(245,216,138). Selecting title→accent was draft-only until Apply, after which actual title RGB became (189,95,76). Adding accent→title made two computed custom properties invalid/empty, and the actual headline used RGB(212,213,205) fallback. Linking panel→title made three names unresolved, and the actual panel used the same fallback. Undo restored the gold panel; Reset restored the navy title and gold panel with zero unresolved. The five native swatches matched the computed states, and the ivory editorial control strip and proof were inspected directly. No application-origin console error or root horizontal overflow occurred.

GitHub showed zero open dependency vulnerability, malware, code scanning and secret scanning alerts; main only, zero open pull requests and issues. These are observed counts, not security certification.

## Reproduce the checks

Run `npm test` and install the pinned development-only browser runner as documented in README. With `CHROMIUM_PATH` set to an available Chromium executable, run `npm run test:browser`. The browser fixtures inspect actual computed custom properties and child swatches/headline/panel, draft state, cycles, dependent fallback, native keyboard and touch, Undo/Reset and archive navigation. They use only fictional local fixture data and block outside requests.
