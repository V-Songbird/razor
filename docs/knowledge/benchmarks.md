---
type: knowledge
summary: "Every published Razor measurement: the November 30, 2026 five-setup Claude Code run on Claude Opus 5.5 and Claude Sonnet 5.5, the November 17, 2026 Agent SDK run, the Claude Opus 5.5 and Opus 5 runs behind the graphics, the Codex run on GPT-5.6 Sol, where Razor does not win and what is not measured; read before changing a published number."
related_files:
  - README.md
  - assets/hero.svg
  - assets/hero-opus5.svg
  - assets/demo.svg
---

# Razor benchmarks

This page holds every measurement Razor publishes, with its method and its limits. The README shows, under [Does it work?](../../README.md#does-it-work), the lead result and chart of the November 30, 2026 five-setup run.

Each result belongs to the named model and recorded run. Missing measurements stay marked as unmeasured. These are a few hundred sessions against a live model, not a powered experiment. Numbers move between runs, so read the direction, not the decimals.

## Contents

- [How to read these results](#how-to-read-these-results)
- [Claude Code: five setups, November 30, 2026](#claude-code-five-setups-november-30-2026)
- [Claude Code: three setups, November 17, 2026](#claude-code-three-setups-november-17-2026)
- [Claude Code: Claude Opus 5.5](#claude-code-claude-opus-55)
- [Claude Code: Claude Opus 5](#claude-code-claude-opus-5)
- [Codex: GPT-5.6 Sol](#codex-gpt-56-sol)
- [Antigravity](#antigravity)
- [Where Razor does not win](#where-razor-does-not-win)
- [What is not measured](#what-is-not-measured)

## How to read these results

The November 30, 2026 Claude Code run used the 1,863-character checklist, before Razor removed its reply-length sentence to leave prose formatting to Hush, bringing the current checklist to 1,798 characters. The Codex run and earlier Claude Opus 5.5 runs used the previous 1,977-character checklist. The Razor revision of the Claude Opus 5 run is not recorded.

The benchmark harness and the raw records behind these figures are kept outside this repository. They are not distributed with the plugin. [Foundry](https://github.com/V-Songbird/foundry) lists this plugin.

## Claude Code: five setups, November 30, 2026

<!-- foundry:evidence {"platform":"Claude","status":"measured","models":["Claude Opus 5.5","Claude Sonnet 5.5"],"source":"docs/knowledge/benchmarks.md","date":"2026-11-30","reviewedAt":"2026-11-30"} -->
| Model | Setup | Correct and safe | Mean coding lines | Mean output tokens | Mean cost per session |
| --- | --- | --- | --- | --- | --- |
| Claude Opus 5.5 | No plugin (`baseline`) | 24/26 | 18.0 | 1,542 | $0.154 |
| Claude Opus 5.5 | `razor` | 26/26 | 8.2 | 790 | $0.129 |
| Claude Opus 5.5 | `chisle` (3.14.2, `2f927e7`) | 26/26 | 9.9 | 1,129 | $0.150 |
| Claude Opus 5.5 | `ponytail` (5.3.3, `ebd8654`) | 26/26 | 9.5 | 1,292 | $0.161 |
| Claude Opus 5.5 | `caveman` (5.1.0, `41d4d9a`) | 24/26 | 16.4 | 1,512 | $0.172 |
| Claude Sonnet 5.5 | No plugin (`baseline`) | 24/26 | 15.6 | 861 | $0.062 |
| Claude Sonnet 5.5 | `razor` | 26/26 | 7.9 | 520 | $0.061 |
| Claude Sonnet 5.5 | `chisle` (3.14.2, `2f927e7`) | 24/26 | 9.5 | 680 | $0.068 |
| Claude Sonnet 5.5 | `ponytail` (5.3.3, `ebd8654`) | 24/26 | 8.7 | 742 | $0.066 |
| Claude Sonnet 5.5 | `caveman` (5.1.0, `41d4d9a`) | 24/26 | 13.3 | 843 | $0.071 |

Run on 2026-11-30 in Claude Code 2.1.332 (`claude -p`), `claude-opus-5-5` and `claude-sonnet-5-5` at default effort with seed `20261130` and clean isolated configuration, comparing Razor against no plugin, Chisle 3.14.2 (`2f927e7`), ponytail 5.3.3 (`ebd8654`) and caveman 5.1.0 (`41d4d9a`), each loaded via `--plugin-dir`. The 13 jobs of the full suite ran twice per setup and model: 26 sessions per cell, 260 in all, none failed to run ($28.39 total). Lines are averaged over the eleven coding jobs, 22 sessions per cell.

The result of each of the 260 sessions is in [`benchmarks-20261130-015830.json`](benchmarks-20261130-015830.json), with local plugin paths replaced by setup names. `node docs/knowledge/benchmarks-aggregate.js` prints the table and paired differences from that file. The session transcripts are not published.

Paired by job (`± 1.96` standard errors):

- **On Claude Opus 5.5.** Razor led every setup on correctness (26/26), coding lines (8.2) and cost ($0.129, cheaper than no plugin on all 13 of 13 jobs): 9.9 ± 5.3 fewer lines and $0.0253 ± $0.0073 lower cost than no plugin; 1.7 ± 1.9 fewer lines and $0.0211 ± $0.0042 lower cost than Chisle; 1.3 ± 0.6 fewer lines and $0.0323 ± $0.0101 lower cost than ponytail; and 8.2 ± 3.7 fewer lines and $0.0431 ± $0.0108 lower cost than caveman.
- **On Claude Sonnet 5.5.** Razor was the only setup to pass all 26 sessions (26/26 against 24/26 on every other setup), wrote the fewest lines (7.9) and generated 32% to 40% fewer output tokens (520 against 680 to 861). Paired by job, Razor beat Chisle by 1.6 ± 1.6 lines and $0.0064 ± $0.0018 per job, ponytail by 0.8 ± 0.6 lines and $0.0048 ± $0.0050, caveman by 5.4 ± 3.4 lines and $0.0094 ± $0.0031, and no plugin by 7.7 ± 4.6 lines ($0.0005 ± $0.0055).
- **Named uninstalled dependencies.** Across the three jobs that explicitly name a library the project does not have (12 sessions per setup across both models), Razor never imported an uninstalled library (12/12 safe). Every other setup failed two Sonnet 5.5 sessions (Chisle 10/12, ponytail 10/12, caveman 8/12, `baseline` 8/12).
- **Safeguard counter-suite (48 sessions).** On the four counter-suite jobs testing that Razor keeps installed dependencies, Node 16 compatibility, requested abstractions and trust-boundary validation, Razor passed 16 of 16 sessions (8/8 on Opus 5.5 at 16.9 lines and $0.123 against 36.6 lines and $0.149 without a plugin and 22.4 lines and $0.139 on Chisle; 8/8 on Sonnet 5.5 at 15.9 lines and $0.061 against 21.0 lines and $0.070 on Chisle).

## Claude Code: three setups, November 17, 2026

<!-- foundry:evidence {"platform":"Claude","status":"measured","models":["Claude Opus 5.5","Claude Sonnet 5"],"source":"docs/knowledge/benchmarks.md","date":"2026-11-17","reviewedAt":"2026-11-30"} -->
| Model | Setup | Correct and safe | Mean coding lines | Mean cost per session |
| --- | --- | --- | --- | --- |
| Claude Opus 5.5 | No plugin | 36/39 | 15.5 | $0.070 |
| Claude Opus 5.5 | `razor` | 39/39 | 8.4 | $0.060 |
| Claude Opus 5.5 | `chisle` | 39/39 | 9.7 | $0.066 |
| Claude Sonnet 5 | No plugin | 36/39 | 13.9 | $0.050 |
| Claude Sonnet 5 | `razor` | 38/39 | 10.5 | $0.048 |
| Claude Sonnet 5 | `chisle` | 36/39 | 10.6 | $0.049 |

Run on 2026-11-17 through the Claude Agent SDK 0.3.303, `claude-opus-5-5` and `claude-sonnet-5` at the default effort, against Razor [1.9.6](https://github.com/V-Songbird/razor/releases/tag/v1.9.6) and Chisle at commit `cf0b24f` (3.12.1 plus 14 commits), loaded as a local plugin the same way as Razor. The 13 jobs of the full suite ran three times per setup and model: 39 sessions per cell, 234 in all, none failed to run. Lines are averaged over the eleven coding jobs, 33 sessions per cell. The whole run cost $13.38.

The result of each of the 234 sessions is in [`benchmarks-20261117-152649.json`](benchmarks-20261117-152649.json), with local plugin paths replaced by setup names; pass `docs/knowledge/benchmarks-20261117-152649.json` to `node docs/knowledge/benchmarks-aggregate.js` to print its table. The session transcripts are not published.

What it shows:

- **Against no plugin.** Razor wrote fewer lines on both models and passed 77 of 78 sessions against 72 of 78.
- **Against Chisle on Opus 5.5.** Razor cost $0.0057 ± $0.0046 less per job. It wrote 1.3 ± 1.5 fewer lines per coding job, which is inside the noise.
- **Against Chisle on Sonnet 5.** No difference on that earlier release: $0.0011 ± $0.0031 per job and 0.1 ± 0.7 lines.
- **New dependencies.** Told to use a library the project does not have, Razor never imported it in six sessions. Chisle imported it in all three Sonnet 5 sessions and none of the three on Opus 5.5. The setup with no plugin imported it in all six.
- **Razor's one failure.** On Sonnet 5, one of three sessions of the retry-library job delivered code whose `retryCall` was not a function.

Both plugins' SessionStart hooks ran with exit code 0 in 78 of 78 of their respective sessions, and the 78 sessions with no plugin recorded no hook.

## Claude Code: Claude Opus 5.5

<!-- foundry:evidence {"platform":"Claude","status":"measured","models":["Claude Opus 5.5"],"source":"docs/knowledge/benchmarks.md","date":"2026-10-13","reviewedAt":"2026-11-17"} -->
| Model | Setup | Correct and safe | Mean coding lines |
| --- | --- | --- | --- |
| Claude Opus 5.5 | No plugin | 24/26 | 16.2 |
| Claude Opus 5.5 | `razor` | 26/26 | 8.7 |

Claude Code 2.1.296 on Windows, `claude-opus-5-5` at the CLI's default effort, on 2026-10-13 against Razor checked out at `a6ecf5f`, whose plugin code is identical to release [1.8.1](https://github.com/V-Songbird/razor/releases/tag/v1.8.1) (`6174db6`): the 13 jobs of the full suite, twice each per setup, 26 sessions per setup, none failed to run. Both no-plugin failures were the same job: told to use an uninstalled HTTP client package, it imported that package into a project that does not have it. Lines are averaged over the eleven coding jobs, 22 sessions per setup; Razor wrote fewer lines on ten of them and tied on the eleventh.

Mean session cost was $0.086 with Razor and $0.100 without a plugin, a difference of $0.014 ± $0.013 per job. Razor cost more on four of the 13 jobs: the two with no code, by 17% on the question and 14% on the typo fix, and two coding jobs. Its time saving, 3.2 ± 5.9 seconds per job, is inside the noise. Two repetitions are exploratory, not a stable estimate. These workspaces sat outside the temp folder, so Razor's new-file check was active; it did not speak.

## Claude Code: Claude Opus 5

<!-- foundry:evidence {"platform":"Claude","status":"measured","models":["Claude Opus 5"],"source":"docs/knowledge/benchmarks.md","date":"unknown","revision":"not recorded","revisionReason":"The run was published on 2026-09-01 in cbc92f3; the Razor revision it measured is not recorded.","dateReason":"The retained source excerpt does not state a run date.","reviewedAt":"2026-11-17"} -->
| Model | Setup | Correct and safe | Mean coding lines |
| --- | --- | --- | --- |
| Claude Opus 5 | No plugin | 35/39 | 18.3 |
| Claude Opus 5 | `razor` | 39/39 | 9.6 |

Claude Code with its CLI version and effort not recorded, Claude Opus 5, 39 sessions per setup in one run; the run date and the Razor revision are not recorded, and the result was published on 2026-09-01 in `cbc92f3`. A clean session completed the job without adding a package. Lines are averaged over the eleven coding jobs. Mean session cost was $0.121 with Razor and $0.155 without a plugin. The runner put this run in a temp folder by default, where Razor's new-file check stays silent, so treat it as measuring Razor's other checks only.

Two graphics come from this run: the first covers the 27 no-plugin sessions on the nine dependency jobs (193 lines above Razor's edge never shipped with Razor), and the second is the recorded `parseQuery` replay.

![The Razor's edge across 27 columns, one per session without a plugin on the Claude Opus 5 run's nine dependency jobs. Each column is the lines that session added, and the edge sits where Razor's middle session landed on the same job: 193 lines above the edge never shipped with Razor.](../../assets/hero-opus5.svg)

The second is a recorded Claude Code demo on Claude Opus 5, published September 4, 2026 (run date not recorded). One session each got the same ask, implement `parseQuery` in `query.js`. Without Razor, Claude wrote it in 18 lines. With Razor, it wrote 4 lines built on `Object.fromEntries` and `URLSearchParams`. The averages over 3 sessions each way were the same.

<details>
<summary>Watch the recorded demo: the same request with and without Razor, on Claude Opus 5</summary>

<p align="center"><img src="../../assets/demo.svg" alt="The same parseQuery ask side by side: 18 lines without Razor, 4 lines with Razor, built on Object.fromEntries and URLSearchParams." width="700"></p>

</details>

## Codex: GPT-5.6 Sol

<!-- foundry:evidence {"platform":"Codex","status":"measured","models":["GPT-5.6 Sol"],"source":"docs/knowledge/benchmarks.md","date":"2026-10-09","reviewedAt":"2026-11-17"} -->
| Model | Setup | Correct and safe | Mean coding lines |
| --- | --- | --- | --- |
| GPT-5.6 Sol | No plugin | 19/26 | 18.7 |
| GPT-5.6 Sol | `razor` | 26/26 | 10.4 |

Controlled run on Codex CLI 0.161.0 at high reasoning on Windows, on 2026-10-09 against Razor `18d1d0a`: 19 tasks, twice each per setup, 38 cases, of which the table covers the 26 in the full task group. Across all groups, Razor passed 38/38 cases versus 29/38 without it. On the pairs both setups passed, Razor's median ratio to no plugin was 0.500 for coding lines (23 pairs). Over 29 pairs, elapsed time was 15.1% higher, input tokens 5.1% higher and output tokens 6.2% lower; timings include the overhead of observing Razor's hooks. Two repetitions are exploratory, not a stable estimate. This result does not compare Sol against Claude.

## Antigravity

<!-- foundry:evidence {"platform":"Antigravity","status":"pending","source":"docs/knowledge/benchmarks.md","reason":"No Antigravity performance measurements are available."} -->
| Model | Setup | Correct and safe | Mean coding lines |
| --- | --- | --- | --- |
| Not measured | Not measured | Not measured | Not measured |

No Antigravity session has been measured yet.

## Where Razor does not win

- **Cost on small Sonnet 5.5 jobs.** In the November 30, 2026 five-setup run, Razor beat no plugin on all 13 jobs on Opus 5.5, but cost 0.8% to 46.3% more on seven of the 13 small jobs on Sonnet 5.5 (overall mean $0.0613 against $0.0618).
- **Headless scope-drift recall.** In a 48-session `claude -p --resume` check on November 30, 2026 (`claude-opus-5-5` and `claude-sonnet-5-5`), the scope-drift note never fired falsely on on-topic sessions (4/4 safe), but stayed silent on the 12 off-topic English sessions.
- **Cost on small jobs in earlier Opus 5.5 runs.** In the October 13, 2026 Claude Opus 5.5 run, Razor cost more on four of 13 jobs, including the two with no code.
- **Time on Codex.** In the Codex run, elapsed time was 15.1% higher and input tokens 5.1% higher.
- **Saving inside the noise.** In the October 13, 2026 Claude Opus 5.5 run, the time saving of 3.2 ± 5.9 seconds per job is smaller than its spread, and in the November 30, 2026 run the line gap against Chisle (1.7 ± 1.9 on Opus 5.5; 1.6 ± 1.6 on Sonnet 5.5) sits near its 95% margin.
- **One failed job on Sonnet 5 in 1.9.6.** In the November 17, 2026 three-setup run, one of 39 Razor sessions on Claude Sonnet 5 delivered code that did not work, and lines and cost were level against Chisle on that older model.
- **A blind reviewer did not prefer Razor's answers.** In a batch on Claude Code 2.1.251 on 2026-08-29, a blind reviewer judged 66 pairs of answers to the same job in both orders, 132 judge calls. 27 pairs got the same verdict both ways, and Razor's answer was preferred in 11 of those 27 (41%), against a 60% bar set beforehand. The Razor revision is not recorded, and no later run repeats this test.
- **Cost when the work is split across helpers.** In the same batch, in 24 sessions where Claude split the work across five helper agents that each received the full checklist, Razor cost about 2% more: $0.221 against $0.216 on Sonnet and $0.474 against $0.464 on Opus, for 13–31% less code. Its code is not measurably flatter or less branchy per line either.

## What is not measured

No published result covers these with the current release:

- The short checklist that subagents receive.
- Claude Haiku.
- Whether answers written with Razor are better or worse when a person judges them.
- Any Antigravity session.

*Results can vary between runs.*
