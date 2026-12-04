# Example forged specs

These markdown files were generated with the deterministic PromptForge engine (no LLM calls):

```bash
npm run forge -- "<brief>" -o examples/<name>.md
```

| File | Brief | Industry |
| --- | --- | --- |
| [fitness-gym.md](./fitness-gym.md) | make a website for a gym | fitness |
| [travel-cabins.md](./travel-cabins.md) | booking site for nine off-grid cabins in Iceland called Nordlight | travel |
| [saas-invoicing.md](./saas-invoicing.md) | SaaS dashboard for freelance invoicing called Ledgerly | saas |
| [health-clinic.md](./health-clinic.md) | modern dental clinic landing page with online booking | health |
| [coffee-roastery.md](./coffee-roastery.md) | specialty coffee roastery with subscription shop | coffee |

Agent-wrapped variants of the gym brief live in [`exports/`](./exports/):

- `CLAUDE.md` shape
- `AGENTS.md` shape
- Cursor `.mdc` rule shape

Paste a mega prompt into Claude Code / Cursor, or copy an export into the matching project file.

## Award tier

Immersive WebGL director specs (art direction, storyboard, shaders, Wow Audit) live in [`award/`](./award/):

```bash
npm run forge -- "immersive portfolio for a creative studio" --tier award -o examples/award/creative-studio.md
```
