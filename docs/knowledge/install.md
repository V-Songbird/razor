---
type: knowledge
summary: "Razor is retired: how to load the last version from a copy, and how to remove an older install."
related_files:
  - README.md
  - .claude-plugin/plugin.json
  - plugin.json
---

# Install or remove Razor

Razor is retired. It gets no updates, and the marketplace that installed it is no longer available.

## Claude Code

You need Claude Code 2.1.323 or later, Node.js 22 or later, and Git.

In a terminal, run:

```shell
git clone https://github.com/V-Songbird/razor.git
claude --plugin-dir ./razor
```

This loads Razor for that session only. To check that it worked, run `claude --plugin-dir ./razor plugin list`. The list names `razor@inline`.

## Codex

Codex installed Razor from the marketplace that is no longer available. No other way to install it in Codex has been tested.

## Antigravity

You need the Antigravity CLI, Node.js 22 or later, and Git. In a terminal, run:

```shell
git clone https://github.com/V-Songbird/razor.git
agy plugin install ./razor
agy plugin list
```

Then start a new conversation. The list names `razor` when it worked. The package was checked with `agy plugin validate` on 2026-12-29, but not installed again this way.

## Update

There are no more versions.

## Remove an older install

If you installed Razor from the Foundry marketplace in Claude Code, run this in a terminal:

```shell
claude plugin uninstall razor@foundry
```

In Codex, run:

```shell
codex plugin remove razor@foundry
```
