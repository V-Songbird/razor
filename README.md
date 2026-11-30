<div align="center">
  <img src="assets/banner-light.png#gh-light-mode-only" alt="Razor" width="900" />
  <img src="assets/banner-dark.png#gh-dark-mode-only" alt="Razor" width="900" />
  <h1>Razor</h1>
  <p><strong>Before adding code, ask whether the project already has what it needs.</strong></p>
</div>

<p align="center"><strong>Available on</strong></p>
<table align="center">
  <tr>
    <td align="center"><a href="#install"><img src="assets/edition-claude.svg" alt="" width="80" height="80" /><br />Claude Code</a></td>
    <td align="center"><a href="docs/knowledge/install.md#codex"><img src="assets/edition-codex.svg" alt="" width="80" height="80" /><br />Codex</a></td>
    <td align="center"><a href="docs/knowledge/install.md#antigravity"><img src="assets/edition-antigravity.svg" alt="" width="80" height="80" /><br />Antigravity</a></td>
  </tr>
</table>

<p align="center"><a href="#install"><strong>Install</strong></a> · <a href="#how-to-use-it">How to use it</a> · <a href="#does-it-work">Does it work?</a> · <a href="#learn-more">Learn more</a></p>

## What does it do?

Razor is an add-on for Claude Code, the AI assistant that writes code for you. It stops over-building before extra packages and files land in your project.

Prompt checklists ask the assistant to stay minimal, then let uninstalled packages slip in anyway. Razor pairs a seven-rung reuse ladder with pre-write guards across `JS/TS`, `Python`, `Rust`, `Go`, `PHP` and `Ruby`.

Before an install, undeclared import, manifest edit or file burst lands, Razor checks what your language and project already provide.

<p align="center"><img src="assets/mascot.svg" alt="Ember considers additions, learns the Razor checklist and gets to work." width="700"></p>

*Ember is the mascot of the Foundry plugins. The scene is an illustration, not a measurement.*

**You ask:** implement `parseQuery` in `query.js`.

**You get:** 4 lines built on `Object.fromEntries` and `URLSearchParams`, against 18 without Razor. One recorded Claude Code session each, on Claude Opus 5, run date not recorded.

<details>
<summary>Watch the recorded session on Claude Opus 5</summary>

<p align="center"><img src="assets/demo.svg" alt="Recorded parseQuery session on Claude Opus 5. 18 lines without Razor versus 4 lines with Razor." width="700"></p>

</details>

## Install

You need Claude Code 2.1.323 or later. You also need Node.js 22 or later, a free program that runs Razor's helpers, and Git, a free tool that tracks changes to your files.

1. Open Claude Code.
2. Type these two lines, one at a time:

   ```text
   /plugin marketplace add V-Songbird/foundry
   /plugin install razor@foundry
   ```

3. Start a new session.

To check that it worked, run `claude plugin list` in a terminal. The list names `razor`.

Using Codex or Antigravity? Follow the [install guide](docs/knowledge/install.md).

To get a new version, follow [Update](docs/knowledge/install.md#update).

## How to use it

- **Do nothing.** Razor works from the next session.
- **Send `razor off`** to pause it for this session, and `razor on` to bring it back. Not on Antigravity.
- **Type `/razor:unused`** to get a report of packages no file uses. It never changes anything.
- **In Codex, type `$razor:unused`.** Codex reads its instructions for that name, but not for a bare `$unused`.
- **Set `RAZOR_DISABLE=1`** to turn Razor off everywhere.

Most people never change a setting. [Razor settings](docs/knowledge/settings.md) lists all of them.

## Does it work?

In recorded test sessions (Claude Code, November 30, 2026), Opus 5.5 and Sonnet 5.5 ran 260 isolated jobs against no plugin, Chisle, ponytail and caveman. Automatic checks graded whether each answer worked and added no unapproved package.

Razor led every measure on both models: 52 of 52 passed, including 12 of 12 uninstalled-library traps where rivals failed on Sonnet 5.5. It wrote the fewest lines (8.2 and 7.9), cost the least ($0.129 and $0.061), and passed 16 of 16 safeguards.

**On Sonnet 5.5, seven small jobs cost slightly more, and the off-topic reminder stayed silent in non-interactive runs.**

<p align="center"><img src="assets/hero.svg" alt="260 Claude Code sessions on Opus 5.5 and Sonnet 5.5. Razor led safety (52 of 52), coding lines (8.2 and 7.9) and session bill ($0.129 and $0.061)." width="700"></p>

Codex was measured separately. No Antigravity session has been measured yet. Results vary between runs.

[Razor benchmarks](docs/knowledge/benchmarks.md) has every batch, the method and every place Razor loses.

## Good to know

- **Razor advises; it does not enforce.** These checks are not a security boundary.
- **Your safeguards stay yours.** Checking input, security and error handling remain your job.
- **Files written by shell commands skip the file checks.** This holds on every host.

[Razor limits](docs/knowledge/limits.md) lists every limit in full.

## Learn more

[How Razor works](docs/knowledge/how-it-works.md) · [Install and update](docs/knowledge/install.md) · [Razor settings](docs/knowledge/settings.md) · [Razor limits](docs/knowledge/limits.md) · [Razor benchmarks](docs/knowledge/benchmarks.md)

Release notes are on the [Razor releases page](https://github.com/V-Songbird/razor/releases). Report a bug on [Razor's issue tracker](https://github.com/V-Songbird/razor/issues), a vulnerability as [SECURITY.md](SECURITY.md) says. To change Razor, read [CONTRIBUTING.md](CONTRIBUTING.md). [Foundry](https://github.com/V-Songbird/foundry) lists the whole family.

## License

MIT, see [LICENSE](LICENSE).
