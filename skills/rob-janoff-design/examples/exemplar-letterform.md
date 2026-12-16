# Exemplar: Tinta, a print shop: letterform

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
