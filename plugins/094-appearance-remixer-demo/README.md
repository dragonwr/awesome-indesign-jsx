# ARR-094 AppearanceRemixerPro — Attribute Mixer

Fast-iteration UXP demo for Adobe InDesign.

## Workflow

**Copy → Remix → Apply**

- Copy: capture the first selected object as the source appearance.
- Remix: independently randomize enabled appearance attributes within configured ranges.
- Apply: apply the current mixed appearance to all selected targets.
- Surprise: randomize remix intensity and run Remix.

## Priority attributes in this iteration

1. Fill Tint — enabled by default, 0–100.
2. Stroke Weight — enabled by default, 0.25–12 pt.
3. Stroke Tint — optional, 0–100.
4. Opacity — optional, 10–100%.

The UI intentionally favors the highest-value, fastest-to-land controls first. The architecture leaves room for fill/stroke color families, blend mode, corner effects, and other appearance attributes later.
