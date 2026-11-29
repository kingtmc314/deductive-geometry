# Interactive values & draggable points

Implemented in this pass:

- `Scene.params` (numeric sliders, optional `hidden`) and `SceneValues`.
- `Scene.steps[].statement` / `note` accept a function of the current values.
- `ScenePlayer` renders a compact "互動數值 · live values" strip inside the plate,
  above the figure, with slider + number input + reset.
- `DragPoint` primitive (`client/src/components/geo/DragPoint.tsx`) converts pointer
  coordinates into SVG user space and reports them to the scene.

Scenes with live input:

| Topic | Scene | Control |
| --- | --- | --- |
| Angles | Adjacent angles on a line | slider ∠AOC + drag C |
| Parallel | Corresponding angles | drag E to rotate the transversal |
| Triangle | Angle sum | drag apex C |
| Congruent | SAS | slider included angle |
| Similar | AAA | slider ratio k |
| Parallelogram | Opposite sides & angles | drag D |
| Polygon | Regular polygons | slider n (3–12) |

Totals remain 9 topics / 33 scenes / 178 steps.

Remaining checks: live layout of the control strip (dev server served stale CSS),
polygon regular tab, mobile width, deploy gh-pages.
