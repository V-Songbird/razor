> [!IMPORTANT]
> **Archived — Superseded by [Foundry 2.0](https://github.com/V-Songbird/foundry).** Standalone Foundry 1.x `razor` has been compiled into **[Foundry 2.0](https://github.com/V-Songbird/foundry)** (`foundry@2.0.0`), a single zero-dependency 3-host plugin and unified CLI. The Foundry 1.x marketplace snapshot is preserved at tag [`archive/marketplace-v1`](https://github.com/V-Songbird/foundry/tree/archive/marketplace-v1), and Claude Desktop UI mod tooling now lives in standalone **[Mod Kit](https://github.com/V-Songbird/mod-kit)**.
>
> **Upgrade from Foundry 1.x (Claude Code):**
> ```shell
> claude plugin uninstall razor@foundry
> claude plugin marketplace update foundry
> claude plugin install foundry@foundry
> ```

<div align="center">
  <img src="assets/banner-light.png#gh-light-mode-only" alt="Razor" width="900" />
  <img src="assets/banner-dark.png#gh-dark-mode-only" alt="Razor" width="900" />
  <h1>Razor</h1>
  <p><strong>Stop your AI from turning a four-line fix into three new files and a fake package.</strong></p>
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

Ask an AI assistant for a small change and it often overbuilds. Left alone, it invents extra files, rewrites built-in features, or imports packages your project never installed.

Asking nicely in a prompt wears off mid-chat. Razor checks what your project and language already include, blocks unapproved packages early, and lowers session bills.

It runs automatically in Claude Code, Codex and Antigravity across JavaScript/TypeScript, Python, Rust, Go, PHP and Ruby. Input checks, safety rules and explicit requests stay intact.

<p align="center"><img src="assets/mascot.svg" alt="An AI bot piles on a fake package, an extra file and 18 lines of bloat. Ember holds the Razor line and stamps a 4-line built-in fix." width="700"></p>

*Ember and the Foundry workbench. Illustration, not a timing measurement.*

<p align="center"><img src="assets/example.svg" alt="Visual preview of Razor on query.js. Unapproved packages and 18-line wrappers are stopped, leaving a 4-line built-in diff ready to merge." width="700"></p>

## Install

You need Claude Code 2.1.323 or later, [Node.js](https://nodejs.org) 22 or later (runs Razor locally), and Git (tracks file changes).

1. Open Claude Code.
2. Type these two lines, one at a time:

   ```text
   /plugin marketplace add V-Songbird/foundry
   /plugin install razor@foundry
   ```

3. Start a new session.

To check that it worked, run `claude plugin list` in a terminal. The list names `razor`.

Using Codex or Antigravity? Follow the [install guide](docs/knowledge/install.md). To get a new version, follow [Update](docs/knowledge/install.md#update).

## How to use it

- **Do nothing.** Razor guards your next session automatically.
- **Send `razor off`** to pause it for one session, and `razor on` to bring it back (Claude Code and Codex).
- **Type `/razor:unused`** for a read-only report of installed packages no file uses. Codex attaches it for `$razor:unused`, but not for a bare `$unused`.
- **Set `RAZOR_DISABLE=1`** to turn Razor off everywhere.

Most people never change a setting. [Razor settings](docs/knowledge/settings.md) lists all of them.

## Does it work?

In recorded test sessions (Claude Code, November 30, 2026), Opus 5.5 and Sonnet 5.5 ran 260 isolated jobs against bare Claude, Chisle, ponytail and caveman. Automatic checks verified whether each solution worked and added zero unapproved packages.

Razor beat every rival on both models: 52 of 52 jobs passed. That includes 12 of 12 fake-package traps where Chisle, ponytail, caveman and bare Claude failed. It wrote 55% fewer lines (8.2 and 7.9 vs 18.0 and 15.6) at the lowest bill ($0.129 and $0.061). All 16 of 16 safeguard runs passed too.

<p align="center"><img src="assets/hero.svg" alt="260 Claude Code sessions comparing Razor against ponytail, Chisle, caveman and No plugin. Razor wrote 8.2 lines with 0 traps failed." width="700"></p>

**On Sonnet 5.5, seven tiny one-file jobs cost slightly more than no plugin, and the off-topic reminder stayed silent in non-interactive runs.**

Codex was measured separately. No Antigravity session has been measured yet. Results vary between runs. [Razor benchmarks](docs/knowledge/benchmarks.md) holds every batch, replay and loss.

## Good to know

- **Razor steers; it is not a sandbox.** These checks are not a security boundary.
- **Your safeguards stay yours.** Reviewing input validation, auth and edge cases remains your job.
- **Shell-written files skip file hooks.** This holds on every host.

[Razor limits](docs/knowledge/limits.md) lists every limit in full.

**Next on the Foundry workbench:** Tired of walls of AI text? Pair Razor with [Hush](https://github.com/V-Songbird/hush) on Claude Code, or add [Collet](https://github.com/V-Songbird/collet) to lock edits inside one task.

## Learn more

[How Razor works](docs/knowledge/how-it-works.md) · [Install and update](docs/knowledge/install.md) · [Razor settings](docs/knowledge/settings.md) · [Razor limits](docs/knowledge/limits.md) · [Razor benchmarks](docs/knowledge/benchmarks.md)

Release notes are on the [Razor releases page](https://github.com/V-Songbird/razor/releases). Report a bug on [Razor's issue tracker](https://github.com/V-Songbird/razor/issues), a vulnerability as [SECURITY.md](SECURITY.md) says. To change Razor, read [CONTRIBUTING.md](CONTRIBUTING.md). [Foundry](https://github.com/V-Songbird/foundry) lists the whole family.

## License

MIT, see [LICENSE](LICENSE).
