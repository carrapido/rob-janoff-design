# Exemplar: Gato Negro, a night bar: essential silhouette with a cut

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
