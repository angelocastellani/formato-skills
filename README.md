# Formato

Make videos with your coding agent. [Formato](https://useformato.com) is the video skills marketplace for Claude Code,
Codex and Cursor: product and motion ads, launch films, explainer reels, brand skits, UGC-style phone demos and faceless
TikTok, Reels and Shorts films. Each format installs on your machine and your agent makes the video there, mostly in
code, with your real brand.

## The Formato plugin (Claude Code)

The plugin brings Formato's MCP server and the skill that uses it. Ask for any video and your agent picks the format,
shows you the real films it made, installs it and makes yours.

```text
/plugin marketplace add angelocastellani/formato-skills
/plugin install formato@formato
```

No sign-in to start. Ask: *"Use Formato to make me a Runaway film about my morning coffee."* Your agent installs the
free format and makes the film. For packs you buy later, your browser opens Formato's sign-in once (Google, or your email
and a six-digit code).

- **Free, no sign-in:** Runaway, a whole format with its renderer: one small thing doubles at every step until it breaks the world.
- **Everything else:** $49 a pack once, or every pack for $99 in the box set. Your agent hands you a Stripe checkout
  link; you pay in your browser. 14-day refund.

### Other agents

The MCP server works in any app that speaks MCP: `https://useformato.com/mcp` (Streamable HTTP, MCP 2026-07-28 and
earlier; it also serves the `formato` skill to clients that load skills from MCP servers). This repository installs in
Claude Code (`.claude-plugin`), Cursor (`.cursor-plugin`), Gemini CLI (`gemini-extension.json`) and every client that
reads Agent Plugins (`plugin.json`, `mcp.json`): Codex, VS Code and Copilot, Kiro, Antigravity and more.

```sh
# Codex
codex mcp add formato --url https://useformato.com/mcp
# Gemini CLI
gemini extensions install https://github.com/angelocastellani/formato-skills
# Claude Code without the plugin
claude mcp add --transport http --scope user formato https://useformato.com/mcp
```

Cursor, VS Code, Claude and ChatGPT: [useformato.com/mcp-server](https://useformato.com/mcp-server). Or hand your agent
this line: *Set up Formato for me: follow https://useformato.com/get-started.md*

### Sell your own video skill

Made a skill that makes videos? Ask your agent to list it on Formato: listing is free, a person reviews it, and you
keep most of each sale. [How selling works](https://useformato.com/sell)

## Free sample format skills

This repository also has four of Formato's nine faceless formats as plain skills (the writing engine, picture rules and
worked examples; the renderer comes with each pack through Formato), plus the shared `whatif` skill that picks between them, and
the `formato` skill above.

| Skill | What it makes | Example on Formato |
| --- | --- | --- |
| [Runaway](skills/runaway) | One small thing doubles at every step until it breaks the world, then a small human joke | [Pass the Note](https://useformato.com/runaway?film=wi-pass-the-note) |
| [Drill](skills/drill) | What to do if a danger happens to you, in numbered steps from official guidance | [Grease Fire](https://useformato.com/drill?film=wi-grease-fire) |
| [Field Guide](skills/field-guide) | Numbered printed plates that draw themselves, in a signature look | [The Long Summer](https://useformato.com/field-guide?film=wi-the-long-summer) |
| [Specimen](skills/specimen) | One object on a stage: how it's made, what's inside, what breaks it | [Glass Tear](https://useformato.com/specimen?film=wi-glass-tear) |

## Install the sample skills

Clone the repo, then copy the skill folders into the place your agent loads skills from. Each format skill works on its own: its folder has the shared guides and its worked examples inside.

### Claude Code

```sh
git clone https://github.com/angelocastellani/formato-skills.git
mkdir -p ~/.claude/skills
cp -R formato-skills/skills/* ~/.claude/skills/
```

Or, inside a project:

```sh
mkdir -p .claude/skills
cp -R /path/to/formato-skills/skills/* .claude/skills/
```

Then ask for a film, or invoke `/runaway`, `/drill`, `/field-guide`, `/specimen` or `/whatif`.

### Cursor

Copy `skills/*` into `~/.agents/skills/` (or the project's `.agents/skills/`). Invoke with `/runaway`, `/drill`, `/field-guide`, `/specimen` or `/whatif`.

### Codex

Same folders as Cursor: copy `skills/*` into `~/.agents/skills/`. Invoke with `$runaway`, `$drill`, `$field-guide`, `$specimen` or `$whatif`.

You can also install from GitHub with [Vercel Labs' skills CLI](https://github.com/vercel-labs/skills):

```sh
npx skills add angelocastellani/formato-skills
```

## What's in here

- `skills/` — each format's `SKILL.md` and any reference docs it points at, from the pack, plus the shared guides and its worked examples (copies: edit the originals, then run `node sync-shared.mjs`)
- `examples/` — the worked examples those skills name (`film.json`, `scenes.tsx`, `SOURCES.md`)

These are the format skills: the writing engine, picture rules and examples. They do not include the Remotion renderer, the voice and sound pipeline, or the other packs.

## The rest of the store

[Motion Ads](https://useformato.com/motion-ads), [Reelforge](https://useformato.com/reelforge), [Skits](https://useformato.com/skits) and the other five faceless formats (New Law, Headcount, Strata, Readout, Little Life) are sold on [useformato.com](https://useformato.com). Each pack is $49 once, or $99 for every pack on the store; 14-day refund. Browse the [full catalog](https://useformato.com/packs).

To render a finished film you still need Node 20 or newer, ffmpeg, Remotion (free for individuals and companies of up to three people; larger companies need a [Remotion company licence](https://www.remotion.pro)), and an ElevenLabs key for the voice.

## License

MIT. See [LICENSE](LICENSE).

## Privacy

The MCP server is Formato's: [privacy policy](https://useformato.com/privacy). The skills run on your machine and send nothing.
