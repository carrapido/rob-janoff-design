# Exemplars: Three Marks and Their Construction Cards

Read this before drawing your first concept. Each mark is for a fictional brand, one per route of `../references/drawing.md`, and each SVG is printed in full below, so there is no need to open the files in `exemplars/`. All three pass `scale-report.ts` at 48 px, and their combined sheet was looked at once, with no fix round needed.

## Tinta, a print shop: letterform

**Idea:** the T of Tinta ("ink") is a fountain-pen nib. **Wink:** the letter is the tool that carries the ink.

```text
canvas  viewBox 0 0 256 256; unit 8
shapes  crossbar: rect 176×48 at (40,40), rx 8 · nib: pentagon (92,80) (164,80) (164,140) (128,224) (92,140)
joins   the nib starts at y=80, inside the crossbar (40..88): 8 units of overlap, no seam
cuts    keyhole hole: circle r=12 at (128,124) + slit x 124..132 down to y=192, one subpath, evenodd
check   slit to nib edge at y=192: 9.7 units (1.8 px at 48 px) · anchors: 9
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><g fill="#111"><rect x="40" y="40" width="176" height="48" rx="8"/><path fill-rule="evenodd" d="M92 80H164V140L128 224L92 140Z M124 135.31A12 12 0 1 1 132 135.31V192H124Z"/></g></svg>
```

The keyhole is one subpath: the circle arc starts where the line x=124 meets it (y = 124 + √(12² − 4²) = 135.31), takes the large arc over the top (flags `1 1`), and the slit closes it.

## Puente, a translation agency: negative-space wink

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

## Gato Negro, a night bar: essential silhouette with a cut (organic subject, no image)

**Idea:** a black cat whose eyes are two crescent moons. **Wink:** the cat only opens its eyes at night. With no image to trace, the cat is reduced to a frontal, symmetric head built from primitives.

```text
canvas  viewBox 0 0 256 256; unit 4
shapes  head: circle r=84 at (128,140) · ears: triangles (48,120) (68,36) (124,74) and its mirror
joins   each ear's base corners sit inside the head (82.5 and 66.1 units from its centre < 84): overlap, no point contact
cuts    eye = circle A r=22 at (98,146) minus circle B r=20 at (106,138); mirrored for the right eye
        A and B meet at (118.70,153.45) and (90.55,125.30): circle–circle formula of drawing.md
check   crescent 13.3 units at its widest (2.5 px at 48 px) · ear tips inside the avatar circle · anchors: 9
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><g fill="#111"><polygon points="48,120 68,36 124,74"/><polygon points="208,120 188,36 132,74"/><path fill-rule="evenodd" d="M44 140A84 84 0 1 1 212 140A84 84 0 1 1 44 140Z M118.7 153.45A22 22 0 1 1 90.55 125.3A20 20 0 0 0 118.7 153.45Z M137.3 153.45A22 22 0 1 0 165.45 125.3A20 20 0 0 1 137.3 153.45Z"/></g></svg>
```

Each crescent follows circle A the long way (flags `1 1`) and comes back along circle B the short way (`0 0`). The mirrored eye flips both sweep flags.
