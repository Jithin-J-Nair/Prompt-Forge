# Award-tier examples

Specs forged with `npm run forge -- "<brief>" --tier award`.

| File | Brief | Concept |
| --- | --- | --- |
| `creative-studio.md` | immersive portfolio for a creative studio | constellation-atelier |
| `sci-fi-headphone.md` | product launch site for a sci-fi headphone | signal-object |
| `gym.md` | a gym website | body-as-circuit |

Each file is a full master build prompt: Phase 0 skill bootstrap, art direction, storyboard, shader recipes, transitions, sound, perf tiers, and Wow Audit loop.

To regenerate:

```bash
npm run forge -- "immersive portfolio for a creative studio" --tier award -o examples/award/creative-studio.md
npm run forge -- "product launch site for a sci-fi headphone" --tier award -o examples/award/sci-fi-headphone.md
npm run forge -- "a gym website" --tier award -o examples/award/gym.md
```

Or write a full agent workspace:

```bash
npm run forge -- award "immersive portfolio for a creative studio" -o ./workspaces/studio
```
