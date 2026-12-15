import { writeFileSync, mkdirSync } from "node:fs";
const entry = `LOCKS verbatim; change only [slots].
1 FACE Mara Venn,32: long oval,high cheekbones,narrow chin; almond hazel eyes 1 eye-width apart,straight heavy brows,straight nose,full lower lip,mole left jaw,faint brow scar,warm-olive freckled pores,black centre-part bob,widow's-peak hairline; no beautify/lookalike.
2 STYLE/LIGHT: 35mm editorial,fine grain,matte skin; teal/amber/cream only; soft key camera-left 45° 4300K,amber rim right,deep soft shadow,muted highlights.
3 TEMPLATE:"Mara Venn [FACE],[pose=3/4 gaze lens],[wardrobe=cream coat],[scene=rain tram],[camera=85mm f/2 chest-up],[STYLE/LIGHT],photoreal,no text" Neg:other face,plastic skin,extra fingers,neon cast.
SCENES(slots only): A rain tram/umbrella; B dawn bakery/apron; C night library/cardigan—same face/mole/scar/hair,left key,teal-amber grade.
CHECK pass=all: eye/brow/nose/mouth shape+spacing; mole/scar/hairline; pores visible; key left/rim right/4300K; palette only; 5 fingers,no warped text. Fail=re-roll. Reuse: swap FACE only.`;
for (const p of ["/output/entry.txt", "./entry.txt"]) {
  try { mkdirSync(p.slice(0, p.lastIndexOf("/")) || ".", { recursive: true }); writeFileSync(p, entry); } catch {}
}
console.log(entry);
