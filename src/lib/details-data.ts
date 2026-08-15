export type Cladding = "lap" | "panel";
export type ViewId = "model" | "overview" | "sill" | "jamb" | "head" | "profiles" | "sequence" | "schedule";

export const VIEWS: { id: ViewId; label: string; plate: string }[] = [
  { id: "model", label: "3D model", plate: "3D" },
  { id: "overview", label: "Assemblies", plate: "A-00" },
  { id: "sill", label: "Sill", plate: "WDW-1" },
  { id: "jamb", label: "Jambs", plate: "WDW-2" },
  { id: "head", label: "Head", plate: "WDW-3" },
  { id: "profiles", label: "Shop brakes", plate: "WDW-4" },
  { id: "sequence", label: "Sequence", plate: "WDW-5" },
  { id: "schedule", label: "Schedule", plate: "WDW-6" },
];

export type Note = {
  n: number;
  title: string;
  body: string;
  layer: string;
};

export const SILL_NOTES: Note[] = [
  {
    n: 1,
    title: "Sloped RO + SuperShield pan",
    body: "Bevel the sill or set a sloped shim (min. 5°). SuperiorFlash the RO with a ½\" interior back dam, then the SuperShield field coat. Nail-fin screws through SuperShield into DensGlass. Leave the sill flange open to drain.",
    layer: "liquid-flash",
  },
  {
    n: 2,
    title: "Sill buck — only fastening substrate",
    body: "Sloped PT or composite in the 3\" polyiso, lagged through SuperShield into the RO. Seal every penetration. Metal screws into this buck only — never into the brick or the 15° pan face.",
    layer: "sill-buck",
  },
  {
    n: 3,
    title: "F-SILL — one piece, tied into the WRB",
    body: "One shop piece: 4\" upstand, 6\" run at 15°, hemmed drip, 2\" end dams. After the metal is set on the buck, tie it back to Rollershield per Master Wall RSLAB: wet coat on the SuperShield field, embed SuperiorShield flashing tape from the DensGlass through the iso joint onto the 4\" upstand (1\" min onto metal, 2\" onto the field), then a Rollershield top coat. Same embed at F-TRANS.",
    layer: "receiver",
  },
  {
    n: 4,
    title: "F-TRANS — siding to masonry, same profile",
    body: "Identical 4×6 @ 15° brake, no end dams, continuous at the brick line. Align the hem with F-SILL. Embed the 4\" upstand in Rollershield the same way: wet coat, SuperiorShield tape from the WRB onto the metal, top coat. 4\" upstand covers the 1½–3\" frame-to-rowlock gap.",
    layer: "apron",
  },
  {
    n: 5,
    title: "F-JAMB dies into the 2\" end dam",
    body: "Notch the bottom of F-JAMB and drop the 5.5\" web into the soldered dam. Seal the joint. Jamb water dumps onto the 15° pan, not into the iso.",
    layer: "c-flash",
  },
  {
    n: 6,
    title: "Rowlock at 15°",
    body: "Standard 15° sloped rowlock. F-LINE sits on that slope. Hemmed drip ¾\" past the brick face. Isolate aluminum from mortar. Do not fasten through the sloped face.",
    layer: "drip",
  },
  {
    n: 7,
    title: "No fiber-cement sill trim",
    body: "5/4 × 4 FC at heads and jambs only. The metal is the sill. Hold siding ⅜\" above the F-TRANS hem so the rainscreen still drains.",
    layer: "trim",
  },
];

export const JAMB_NOTES: Note[] = [
  {
    n: 1,
    title: "RO wrap — jambs last over the sill",
    body: "SuperiorFlash wraps each jamb, overlapping the sill flash and stopping short of the head. Carry 4–6\" onto the DensGlass face.",
    layer: "liquid-flash",
  },
  {
    n: 2,
    title: "Fin screwed to DensGlass",
    body: "Sealant under the jamb fin. Fasten every slot through SuperShield into DensGlass. Do not fasten the fin to the CI or the rainscreen.",
    layer: "window",
  },
  {
    n: 3,
    title: "Membrane over the fin",
    body: "SuperiorFlash or tape 1\" onto the frame, across the fin, onto the field coat. Laps the sill. Head laps this course.",
    layer: "fin-flash",
  },
  {
    n: 4,
    title: "F-JAMB covers CI + Knight 150",
    body: "4″ inner leg behind the 5/4 × 4 FC. 5.5″ web covers the 3″ polyiso + 1.50″ girt + 1″. ½″ kick. Full height. Top is lapped by F-HEAD. Bottom dies into the F-SILL 2″ end dam.",
    layer: "c-flash",
  },
  {
    n: 5,
    title: "Knight 150 at the opening",
    body: "Vertical CI-GIRT for lap; HCI or CI + PanelRail for 48×120 panels. ThermaStop on every fastener. Stop girts so they never punch the C or the sill metal.",
    layer: "girt",
  },
  {
    n: 6,
    title: "5/4 × 4 fiber-cement jamb",
    body: "5/4 × 4 FC trim at the jamb, fastened to the Knight girt — not through the C web and not through the nail fin. Backer rod + Class 50 to the frame. The C outer return is behind this board.",
    layer: "trim",
  },
  {
    n: 7,
    title: "Interior air seal",
    body: "Low-expansion window-and-door foam in the first inch only. Leave the outer RO open so water can drain to the pan.",
    layer: "foam",
  },
];

export const HEAD_NOTES: Note[] = [
  {
    n: 1,
    title: "Head RO + SuperShield",
    body: "SuperiorFlash the head and header/jack joints before the field coat. Carry 4–6\" onto the DensGlass face and down each jamb.",
    layer: "liquid-flash",
  },
  {
    n: 2,
    title: "Sealant under the head fin",
    body: "Continuous sealant between the head nail fin and the flashed RO. Fasten every slot through SuperShield into DensGlass.",
    layer: "window",
  },
  {
    n: 3,
    title: "Flange flash past both jambs",
    body: "Membrane over the head fin, 1\" onto the frame and onto the field AWB. Extend 1\" past both jamb flashes so the head is the last membrane course.",
    layer: "fin-flash",
  },
  {
    n: 4,
    title: "F-HEAD over the 4″ FC",
    body: "3″ top leg under the siding. 5″ drop covers the 4″ fiber-cement head + drip. ½″ hem. Laps both F-JAMB legs. Regal White, 4 pcs @ 10′.",
    layer: "c-flash",
  },
  {
    n: 5,
    title: "Knight girts break at the head",
    body: "Do not run a girt through the head metal. Restart above the flashing. ThermaStop on every fastener through the polyiso.",
    layer: "girt",
  },
  {
    n: 6,
    title: "5/4 × 4 fiber-cement head",
    body: "5/4 × 4 FC head trim fastens to girts above the window. Sits under the metal drip. Lap siding above laps the metal — never the reverse. Battens do not puncture the flashing.",
    layer: "trim",
  },
];

export const SEQUENCE = [
  {
    step: 1,
    title: "Sheathing",
    detail: "Hang DensGlass. Fasten per GP. Treat joints and fasteners with Rollershield mesh / tape so the field coat is monolithic.",
  },
  {
    step: 2,
    title: "Flash the rough opening first",
    detail:
      "SuperiorFlash the sill (with back dam), jambs, and head — 12–15 mils, 4–6\" onto the face. Butterfly the corners. Let it skin. Then roll Rollershield-RS field coat to 10 mils DFT, lapping onto the RO flash.",
  },
  {
    step: 3,
    title: "Continuous insulation",
    detail: "Install 3\" polyiso. Tape foil facer joints if used as a secondary drain plane. Leave the RO clear. Cut foam to later butt the window frame, not the nail fin.",
  },
  {
    step: 4,
    title: "Brick wainscot",
    detail:
      "Set H&B X-Seal 3\" anchors through the CI (prongs on studs, X-Seal tape at the AWB). Lay brick with a 1\" cavity. Terminate with a 15° sloped rowlock. Weeps only at the base of the veneer.",
  },
  {
    step: 5,
    title: "F-TRANS — siding to masonry",
    detail:
      "Set the 4×6 @ 15° line flashing over the rowlock, continuous. 4\" upstand against the polyiso. Hemmed drip past the brick. Same brake that will be used at the window.",
  },
  {
    step: 6,
    title: "Set the Pella unit",
    detail:
      "Dry-fit, mark the fin, then sealant at head and jambs only. Shim the sill on horseshoe blocks. Fasten every slot. Confirm plumb, level, square, and even reveal before finishing fasteners.",
  },
  {
    step: 7,
    title: "Flange flash — jambs then head",
    detail: "SuperiorFlash or compatible tape over jamb fins (laps the sill). Then the head, extending past both jambs. Do not tape the sill flange.",
  },
  {
    step: 8,
    title: "Sill buck + F-SILL",
    detail:
      "Set the sloped sill buck in the 3\" CI and lag it to the RO. Install one F-SILL piece — same 4×6 @ 15° brake as F-TRANS — with 2\" soldered end dams. Screw the upstand to the buck. Align the hem with F-TRANS. Then embed: wet Rollershield on SuperShield, SuperiorShield tape from the WRB through the iso joint onto the metal, Rollershield top coat.",
  },
  {
    step: 9,
    title: "F-JAMB + F-HEAD",
    detail:
      "Install F-JAMB at each jamb covering the CI + Knight 150. Notch the bottom into the F-SILL end dam. Install F-HEAD (3×5 + hem) over the 4\" FC, lapping both jambs.",
  },
  {
    step: 10,
    title: "Knight Wall 150",
    detail:
      "Vertical CI-GIRT 1.50\" for 7.25\" lap siding. HCI-GIRT 1.50\" (or CI + PanelRail) for 48×120 vertical panels. Locate a girt at each jamb. ThermaStop on every fastener. Stop short of the metal.",
  },
  {
    step: 11,
    title: "5/4 × 4 FC, cladding, sealant",
    detail:
      "5/4 × 4 fiber-cement at heads and jambs only — no sill board. Fasten trim to the girts, not through the C. Hold siding ⅜\" above the F-TRANS hem. Backer rod + Class 50 at the frame. Interior: partial-depth foam.",
  },
];

export const MATERIALS = [
  {
    mark: "01",
    item: "Window",
    spec: "Pella new-construction nail-fin unit. Fasteners, shim pattern, and sealant per the Pella instruction for fluid-applied WRB. Confirm series (flange geometry varies).",
  },
  {
    mark: "02",
    item: "Sheathing",
    spec: "Georgia-Pacific DensGlass, joints treated. Substrate for the air/water barrier.",
  },
  {
    mark: "03",
    item: "Air / water barrier",
    spec: "Master Wall Rollershield-RS (or VB if a vapor barrier is required), 10 mils DFT. Field coat after RO flashing.",
  },
  {
    mark: "04",
    item: "Liquid flashing",
    spec: "Master Wall SuperiorFlash, 12–15 mils at all rough openings, 4–6\" onto the DensGlass face. Compatible flashing tape at sheathing joints.",
  },
  {
    mark: "05",
    item: "Continuous insulation",
    spec: "3\" foil-faced polyiso, joints tight. Compatible with Rollershield and Knight fasteners.",
  },
  {
    mark: "06",
    item: "Brick anchors",
    spec: "Hohmann & Barnard X-Seal, 3\" to match CI. Prongs bear on studs. X-Seal tape at each AWB penetration. Spacing per structural.",
  },
  {
    mark: "07",
    item: "Brick veneer",
    spec: "Anchored brick, 1\" cavity. 15° sloped rowlock at the top of the wainscot. Weeps at the base of the veneer.",
  },
  {
    mark: "08",
    item: "Sheet metal",
    spec: "Regal White 0.032\" aluminum. F-JAMB: 4 × 5.5 + ½ kick. F-HEAD: 3 × 5 + ½ hem, 4 pcs @ 10'. F-LINE: 4\" upstand × 6\" run at 15° + hem — used as F-SILL (with 2\" soldered end dams) and as F-TRANS (continuous, no dams).",
  },
  {
    mark: "09",
    item: "Sill buck",
    spec: "Sloped PT or composite blocking in the 3\" polyiso at the window sill. Lagged through SuperShield into RO framing. Sole fastening substrate for F-SILL.",
  },
  {
    mark: "10",
    item: "Cladding support",
    spec: "Knight Wall 150 CI system (1.50\"). Vertical CI-GIRT for lap siding; HCI-GIRT or CI-GIRT + PanelRail for vertical panels. ThermaStop washers required.",
  },
  {
    mark: "11",
    item: "Fiber-cement trim",
    spec: "5/4 × 4 fiber cement at heads and jambs only. Fasten to Knight girts. No FC sill — F-SILL is the sill.",
  },
  {
    mark: "12",
    item: "Lap siding",
    spec: "7.25\" lap siding. 5/4 × 4 FC at openings and vertical terminations. ⅜\" clearance above the F-TRANS hem.",
  },
  {
    mark: "13",
    item: "Vertical panels",
    spec: "48\" × 120\" vertical panels with batten strips. 5/4 × 4 FC at openings and vertical terminations.",
  },
  {
    mark: "14",
    item: "Sealant",
    spec: "ASTM C920 Class 50, compatible with SuperShield / SuperiorFlash and the Pella frame. Backer rod at trim joints.",
  },
];

export const PRINCIPLES = [
  {
    title: "Shingle every layer",
    body: "Water must hit the next layer farther outboard and farther down. Head laps jambs. Jambs lap the sill. F-SILL and F-TRANS are the same 15° line. Siding laps metal flashings. Never reverse a lap.",
  },
  {
    title: "Metal is embedded in the WRB",
    body: "Per Master Wall RSLAB: wet Rollershield on SuperShield, embed SuperiorShield flashing tape from the DensGlass field through the iso joint onto the metal (1\" min onto metal, 2\" onto field), top-coat Rollershield. The flashing is not just lapped on the CI — it is tied into the air/water barrier.",
  },
  {
    title: "Two drainage planes",
    body: "Rollershield on DensGlass is the air/water plane and drains to foundation flashings. The Knight rainscreen (and the brick cavity) are separate. F-TRANS keeps rainscreen water off the brick — it does not dump into the masonry cavity.",
  },
  {
    title: "The sill flange is a drain, not a dam",
    body: "Pella’s fluid-applied sequence seals the head and jambs and leaves the sill flange open. Taping or caulking the sill flange traps water behind the unit.",
  },
  {
    title: "Do not fasten through flashings",
    body: "Knight girts, trim, and cladding screws stop short of the metal. A puncture in the 15° pan is a leak. Fasten F-SILL through the 4\" upstand into the buck only.",
  },
];
