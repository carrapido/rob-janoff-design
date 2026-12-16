# Exemplar: Puente, a translation agency: negative-space wink

**Idea:** a speech bubble with an arch cut out of it is a bridge. **Wink:** a word that carries you across, found in the negative space.

```text
canvas  viewBox 0 0 256 256; unit 8; inside the r=112 avatar circle
shapes  bubble: rounded rect x 32..224, y 56..176, top corners r=24 · tail from the left leg to (48,204)
cuts    arch: semicircle r=56 centred at (128,176), cut from the bottom edge (drawn, not masked)
check   legs 40 units, deck 64 units above the arch · anchors: 11
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path fill="#111" d="M56 56H200A24 24 0 0 1 224 80V176H184A56 56 0 0 0 72 176H64L48 204L32 168V80A24 24 0 0 1 56 56Z"/></svg>
```

One outline walks the whole shape. The arch goes from (184,176) to (72,176) over the top, which is counterclockwise on screen, so its sweep flag is `0`.
