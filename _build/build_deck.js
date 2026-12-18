const pptxgen = require("pptxgenjs");
const path = require("path");
const fs = require("fs");
const { applyTheme } = require("/Users/tigistu/.claude/skills/synced/3a1a140a-2e3b-4b89-a25d-0e7cc11a69a0_0e350151-dede-4ba2-beda-61728372fe2e/pptx/scripts/apply_theme.js");

const FIG = "/Users/tigistu/Desktop/Projects/Class Project 03/Curry Three-Point Project/figures/";
const IMG = path.join(__dirname, "img/");
const OUT = path.join(__dirname, "Curry_Three_Point_Presentation.pptx");
const NOTES = JSON.parse(fs.readFileSync(path.join(__dirname, "notes.json"), "utf8"));

// Palette
const BG = "0D1117", CARD = "161B22", CARD2 = "1F2630", BLUE = "1D428A", GOLD = "FFC72C",
      WHITE = "FFFFFF", MUTED = "AAB4C0", TEAL = "2A9D8F", CORAL = "E76F51", LINE = "30363D";

const THEME = {
  name: "Warriors Analytics",
  headFontFace: "Arial Black",
  bodyFontFace: "Arial",
  colors: { dk1: BG, lt1: WHITE, dk2: CARD, lt2: MUTED, accent1: BLUE, accent2: GOLD,
            accent3: TEAL, accent4: CORAL, accent5: "8B949E", accent6: "3A6BC4",
            hlink: GOLD, folHlink: "E0B020" },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.author = "Tigistu Korga";
pres.title = "What Kind of Three Is It? Clustering Stephen Curry's Three-Point Shots";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };

const W = 13.333, M = 0.6;

pres.defineSlideMaster({
  title: "TITLE",
  background: { color: BG },
  objects: [],
});
pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: BG },
  objects: [
    { placeholder: { options: { name: "eyebrow", type: "body", x: M, y: 0.4, w: 9, h: 0.32,
        fontFace: "Arial", fontSize: 12, bold: true, color: GOLD, charSpacing: 3, margin: 0, valign: "middle" },
        text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: M, y: 0.72, w: W - 2 * M, h: 0.8,
        fontFace: "Arial Black", fontSize: 32, color: WHITE, margin: 0, valign: "middle", align: "left" }, text: "" } },
    { text: { text: "CURRY 3PT CLUSTERING  ·  NBA SHOT LOGS 2014–15",
        options: { x: M, y: 7.0, w: 7, h: 0.3, fontFace: "Arial", fontSize: 9, color: MUTED, charSpacing: 2, margin: 0 } } },
  ],
  slideNumber: { x: W - M - 0.6, y: 7.0, w: 0.6, h: 0.3, fontFace: "Arial", fontSize: 9, color: GOLD, align: "right" },
});

let n = 0;
function content(eyebrow, title) {
  const s = pres.addSlide({ masterName: "CONTENT" });
  s.addText(eyebrow, { placeholder: "eyebrow" });
  s.addText(title, { placeholder: "title" });
  s.addNotes(NOTES[n++].notes);
  return s;
}
// white card holding a notebook figure, image fit inside with padding
function figCard(s, file, x, y, w, h, pad = 0.15) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: WHITE }, rectRadius: 0.08,
    line: { color: WHITE }, objectName: "figure card" });
  s.addImage({ path: FIG + file, x: x + pad, y: y + pad, w: w - 2 * pad, h: h - 2 * pad,
    sizing: { type: "contain", w: w - 2 * pad, h: h - 2 * pad }, altText: file });
}
function credit(s, text, x, y, w, align = "left") {
  s.addText(text, { x, y, w, h: 0.25, fontFace: "Arial", fontSize: 8, color: MUTED, margin: 0, align, isTextBox: true });
}
function stat(s, big, label, x, y, w, color = GOLD, bigSize = 40) {
  s.addText(big, { x, y, w, h: 0.75, fontFace: "Arial Black", fontSize: bigSize, color, margin: 0, isTextBox: true, valign: "bottom" });
  s.addText(label, { x, y: y + 0.8, w, h: 0.6, fontFace: "Arial", fontSize: 13, color: MUTED, margin: 0, isTextBox: true, valign: "top" });
}
function card(s, x, y, w, h, color = CARD) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color }, rectRadius: 0.1, line: { color: LINE, width: 0.75 } });
}

// ---------- 1. Title ----------
{
  const s = pres.addSlide({ masterName: "TITLE" });
  // photo right half, full bleed
  s.addImage({ path: IMG + "curry_2015.jpg", x: 6.9, y: 0, w: W - 6.9, h: 7.5,
    sizing: { type: "cover", w: W - 6.9, h: 7.5 }, altText: "Stephen Curry shooting a jump shot, Warriors at Wizards, Feb 24 2015" });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.9, y: 7.05, w: W - 6.9, h: 0.45, fill: { color: BG, transparency: 30 }, line: { color: BG, transparency: 100 } });
  credit(s, "Photo: Keith Allison · CC BY-SA 2.0 · Wikimedia Commons · Warriors at Wizards, Feb 24 2015", 7.1, 7.15, W - 7.3, "right");
  s.addText("CLASS PROJECT 03  ·  CLUSTERING", { x: M, y: 1.2, w: 6, h: 0.35, fontFace: "Arial", fontSize: 13, bold: true, color: GOLD, charSpacing: 3, margin: 0, isTextBox: true });
  s.addText("WHAT KIND OF THREE IS IT?", { x: M, y: 1.7, w: 6.0, h: 2.3, fontFace: "Arial Black", fontSize: 42, color: WHITE, margin: 0, valign: "top", isTextBox: true });
  s.addText("Clustering Stephen Curry's three-point shots against the rest of the NBA", { x: M, y: 4.1, w: 5.8, h: 0.9, fontFace: "Arial", fontSize: 18, color: MUTED, margin: 0, valign: "top", isTextBox: true });
  // algorithm chips
  const chips = ["K-MEANS", "WARD", "DBSCAN"];
  chips.forEach((c, i) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M + i * 1.75, y: 5.25, w: 1.55, h: 0.42, fill: { color: BLUE }, rectRadius: 0.21, line: { color: BLUE } });
    s.addText(c, { x: M + i * 1.75, y: 5.25, w: 1.55, h: 0.42, fontFace: "Arial", fontSize: 11, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0, isTextBox: true });
  });
  s.addText("Tigistu Korga  ·  Fall 2026", { x: M, y: 6.4, w: 5.5, h: 0.4, fontFace: "Arial", fontSize: 14, color: WHITE, margin: 0, isTextBox: true });
  s.addNotes(NOTES[n++].notes);
}

// ---------- 2. Question + data ----------
{
  const s = content("THE QUESTION", "What threes does Curry take?");
  s.addText("What types of three-point shots does Stephen Curry take, and how does his shot mix compare with the rest of the league?",
    { x: M, y: 1.65, w: 11.5, h: 0.8, fontFace: "Arial", fontSize: 17, color: MUTED, margin: 0, isTextBox: true, valign: "top" });
  const stats = [["33,024", "usable three-point attempts"], ["281", "NBA players"], ["10,000", "non-Curry threes used to train"], ["450", "Curry threes held out as unseen data"]];
  const cw = (W - 2 * M - 3 * 0.3) / 4;
  stats.forEach(([b, l], i) => {
    const x = M + i * (cw + 0.3);
    card(s, x, 2.65, cw, 1.75);
    stat(s, b, l, x + 0.25, 2.8, cw - 0.5, i === 3 ? GOLD : WHITE, 36);
  });
  s.addText("THREE FEATURES, NOTHING ELSE", { x: M, y: 4.75, w: 8, h: 0.3, fontFace: "Arial", fontSize: 12, bold: true, color: GOLD, charSpacing: 3, margin: 0, isTextBox: true });
  const feats = [["SHOT_DIST", "feet from the basket", "Where?"], ["CLOSE_DEF_DIST", "feet to the nearest defender", "How open?"], ["DRIBBLES", "dribbles before the shot", "How created?"]];
  const fw = (W - 2 * M - 2 * 0.3) / 3;
  feats.forEach(([f, d, q], i) => {
    const x = M + i * (fw + 0.3);
    card(s, x, 5.15, fw, 1.5, BLUE);
    s.addText(q, { x: x + 0.25, y: 5.28, w: fw - 0.5, h: 0.4, fontFace: "Arial Black", fontSize: 18, color: GOLD, margin: 0, isTextBox: true });
    s.addText(f, { x: x + 0.25, y: 5.72, w: fw - 0.5, h: 0.35, fontFace: "Courier New", fontSize: 15, bold: true, color: WHITE, margin: 0, isTextBox: true });
    s.addText(d, { x: x + 0.25, y: 6.08, w: fw - 0.5, h: 0.4, fontFace: "Arial", fontSize: 14, color: "DCE3EA", margin: 0, isTextBox: true });
  });
}

// ---------- 3. Game plan ----------
{
  const s = content("METHOD", "The game plan");
  const steps = [
    ["1", "CLEAN", "Keep threes ≥ 22 ft", "872 bad rows removed (2.6%)"],
    ["2", "TRAIN", "10,000 non-Curry threes", "Scaled to mean 0, SD 1 · seed 42"],
    ["3", "CLUSTER", "K-Means · Ward · DBSCAN", "Compared with silhouette score"],
    ["4", "TEST", "Curry's 450 threes", "Unseen data, assigned to clusters"],
  ];
  const sw = 2.75, gap = 0.38, y = 2.0;
  steps.forEach(([num, head, l1, l2], i) => {
    const x = M + i * (sw + gap);
    card(s, x, y, sw, 3.2, i === 3 ? BLUE : CARD);
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: y + 0.3, w: 0.75, h: 0.75, fill: { color: GOLD }, line: { color: GOLD } });
    s.addText(num, { x: x + 0.3, y: y + 0.3, w: 0.75, h: 0.75, fontFace: "Arial Black", fontSize: 24, color: BG, align: "center", valign: "middle", margin: 0, isTextBox: true });
    s.addText(head, { x: x + 0.3, y: y + 1.3, w: sw - 0.6, h: 0.45, fontFace: "Arial Black", fontSize: 20, color: WHITE, margin: 0, isTextBox: true });
    s.addText(l1, { x: x + 0.3, y: y + 1.85, w: sw - 0.6, h: 0.6, fontFace: "Arial", fontSize: 15, bold: true, color: WHITE, margin: 0, isTextBox: true, valign: "top" });
    s.addText(l2, { x: x + 0.3, y: y + 2.45, w: sw - 0.6, h: 0.6, fontFace: "Arial", fontSize: 13, color: i === 3 ? "DCE3EA" : MUTED, margin: 0, isTextBox: true, valign: "top" });
    if (i < 3) s.addText("›", { x: x + sw, y: y + 1.2, w: gap, h: 0.8, fontFace: "Arial Black", fontSize: 30, color: GOLD, align: "center", valign: "middle", margin: 0, isTextBox: true });
  });
  card(s, M, 5.6, W - 2 * M, 0.9, CARD2);
  s.addText([{ text: "Made or missed is NOT a feature.  ", options: { bold: true, color: GOLD } },
             { text: "It is only used afterwards to compute three-point percentage for each cluster.", options: { color: WHITE } }],
    { x: M + 0.3, y: 5.6, w: W - 2 * M - 0.6, h: 0.9, fontFace: "Arial", fontSize: 16, valign: "middle", margin: 0, isTextBox: true });
}

// ---------- 4. Picking K ----------
{
  const s = content("K-MEANS", "Picking K = 4");
  figCard(s, "fig03_kmeans_elbow_silhouette.png", M, 1.75, 8.6, 2.95);
  const x = M + 8.6 + 0.4, w = W - M - x;
  stat(s, "0.481", "silhouette at K = 4: the elbow bends and the score climbs back up", x, 1.75, w, GOLD, 40);
  stat(s, "0.570", "K = 2 scores highest, but two groups are too few to describe shot types", x, 3.35, w, WHITE, 28);
  stat(s, "0.291", "K = 5 drops sharply", x, 4.8, w, WHITE, 28);
  card(s, M, 5.0, 8.6, 1.0, CARD2);
  s.addText([{ text: "Rule of thumb  ", options: { bold: true, color: GOLD } },
             { text: "choose K where the inertia curve bends and the clusters are still well separated.", options: { color: WHITE } }],
    { x: M + 0.3, y: 5.0, w: 8.0, h: 1.0, fontFace: "Arial", fontSize: 16, margin: 0, isTextBox: true, valign: "middle" });
}

// ---------- 5. Four types ----------
{
  const s = content("THE CLUSTERS", "Four types of threes");
  const types = [
    ["Typical", BLUE, "24.5 ft", "5.2 ft", "0.4", "77.0%", "34.9%"],
    ["Wide-open", GOLD, "24.1 ft", "11.6 ft", "0.2", "13.8%", "40.4%"],
    ["Off-the-dribble", TEAL, "25.2 ft", "4.8 ft", "9.2", "7.7%", "31.9%"],
    ["Deep", CORAL, "36.8 ft", "6.2 ft", "1.6", "1.4%", "7.7%"],
  ];
  const cw = (W - 2 * M - 3 * 0.3) / 4, y = 1.75, h = 4.85;
  types.forEach(([name, col, d, def, dr, share, pct], i) => {
    const x = M + i * (cw + 0.3);
    card(s, x, y, cw, h);
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: y + 0.35, w: 0.38, h: 0.38, fill: { color: col }, line: { color: col === BLUE ? "5B7FC7" : col } });
    s.addText(name.toUpperCase(), { x: x + 0.3, y: y + 0.85, w: cw - 0.5, h: 0.45, fontFace: "Arial Black", fontSize: 15, color: WHITE, margin: 0, isTextBox: true });
    const rows = [["Distance", d], ["Defender", def], ["Dribbles", dr]];
    rows.forEach(([k, v], j) => {
      s.addText(k, { x: x + 0.3, y: y + 1.5 + j * 0.45, w: 1.3, h: 0.4, fontFace: "Arial", fontSize: 14, color: MUTED, margin: 0, isTextBox: true });
      s.addText(v, { x: x + 1.5, y: y + 1.5 + j * 0.45, w: cw - 1.8, h: 0.4, fontFace: "Arial", fontSize: 15, bold: true, color: WHITE, align: "right", margin: 0, isTextBox: true });
    });
    s.addShape(pres.shapes.LINE, { x: x + 0.3, y: y + 2.95, w: cw - 0.6, h: 0, line: { color: LINE, width: 1 } });
    stat(s, share, "of league threes", x + 0.3, y + 3.0, cw - 0.6, WHITE, 28);
    s.addText([{ text: pct, options: { bold: true, color: GOLD } }, { text: "  league 3P%", options: { color: MUTED } }],
      { x: x + 0.3, y: y + 4.25, w: cw - 0.6, h: 0.4, fontFace: "Arial", fontSize: 15, margin: 0, isTextBox: true });
  });
  credit(s, "Cluster centers from K-Means (K = 4) in original units. Share and 3P% over all 32,574 non-Curry threes.", M, 6.68, 10);
}

// ---------- 6. Three algorithms ----------
{
  const s = content("MODEL COMPARISON", "Three algorithms, one answer?");
  figCard(s, "fig07_pca_three_models.png", M, 1.7, W - 2 * M, 3.7, 0.12);
  const items = [
    ["K-MEANS", "0.481", "silhouette · 4 clear shot types", GOLD],
    ["WARD", "85.6%", "same cluster as K-Means · silhouette 0.457", WHITE],
    ["DBSCAN", "1 cluster", "2.9% noise at eps 0.5 · eps 0.3 gives 14 pieces", CORAL],
  ];
  const cw = (W - 2 * M - 2 * 0.3) / 3;
  items.forEach(([h, b, l, col], i) => {
    const x = M + i * (cw + 0.3);
    s.addText([{ text: h + "   ", options: { fontFace: "Arial", fontSize: 12, bold: true, color: MUTED, charSpacing: 3 } },
               { text: b, options: { fontFace: "Arial Black", fontSize: 22, color: col } }],
      { x, y: 5.6, w: cw, h: 0.55, margin: 0, isTextBox: true, valign: "middle" });
    s.addText(l, { x, y: 6.18, w: cw, h: 0.4, fontFace: "Arial", fontSize: 13, color: WHITE, margin: 0, isTextBox: true, valign: "top" });
  });
}

// ---------- 7. Curry share ----------
{
  const s = content("CURRY VS THE LEAGUE", "Curry's signature: off the dribble");
  const cats = ["Typical", "Wide-open", "Off-the-dribble", "Deep"];
  s.addChart(pres.charts.BAR, [
    { name: "Stephen Curry", labels: cats, values: [62.9, 11.6, 24.2, 1.3] },
    { name: "Rest of NBA", labels: cats, values: [77.0, 13.8, 7.7, 1.4] },
  ], {
    x: M, y: 1.7, w: 7.2, h: 4.9, barDir: "col", barGapWidthPct: 60,
    chartColors: [GOLD, "3A6BC4"],
    showTitle: true, title: "Share of each player group's threes (%)", titleColor: MUTED, titleFontSize: 13, titleFontFace: "+mn-lt",
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: WHITE, dataLabelFontSize: 11, dataLabelFontFace: "+mn-lt", dataLabelFormatCode: "0.0",
    catAxisLabelColor: "DCE3EA", catAxisLabelFontSize: 12, catAxisLabelFontFace: "+mn-lt", catAxisLineShow: false,
    valAxisHidden: true, valAxisMaxVal: 90, valAxisMinVal: 0,
    valGridLine: { style: "none" }, catGridLine: { style: "none" },
    showLegend: true, legendPos: "t", legendColor: "DCE3EA", legendFontSize: 12, legendFontFace: "+mn-lt",
  });
  const x = 8.2, w = 2.45;
  s.addText("24.2%", { x, y: 1.8, w, h: 0.8, fontFace: "Arial Black", fontSize: 40, color: GOLD, margin: 0, isTextBox: true });
  s.addText("of Curry's threes come off the dribble", { x, y: 2.6, w, h: 0.7, fontFace: "Arial", fontSize: 14, color: WHITE, margin: 0, isTextBox: true, valign: "top" });
  s.addText("7.7%", { x, y: 3.5, w, h: 0.7, fontFace: "Arial Black", fontSize: 32, color: "7FA2E8", margin: 0, isTextBox: true });
  s.addText("for the rest of the NBA", { x, y: 4.2, w, h: 0.4, fontFace: "Arial", fontSize: 14, color: WHITE, margin: 0, isTextBox: true });
  card(s, x, 4.85, w, 1.3, BLUE);
  s.addText([{ text: "≈ 3×", options: { fontFace: "Arial Black", fontSize: 28, color: GOLD, breakLine: true } },
             { text: "the league share", options: { fontFace: "Arial", fontSize: 13, color: WHITE } }],
    { x: x + 0.2, y: 4.85, w: w - 0.4, h: 1.3, valign: "middle", margin: 0, isTextBox: true });
  // photo
  s.addImage({ path: IMG + "curry_dribble.jpg", x: 10.95, y: 1.7, w: 1.78, h: 4.65,
    sizing: { type: "cover", w: 1.78, h: 4.65 }, altText: "Stephen Curry dribbling up the court, 2016" });
  credit(s, "Photo: Keith Allison · CC BY-SA 2.0 · Wikimedia Commons", 8.2, 6.5, W - M - 8.2, "right");
}

// ---------- 8. 3P% ----------
{
  const s = content("SHOOTING PERCENTAGE", "And he makes them");
  const cats = ["Typical", "Wide-open", "Off-the-dribble", "Deep"];
  s.addChart(pres.charts.BAR, [
    { name: "Stephen Curry", labels: cats, values: [39.9, 46.2, 46.8, 16.7] },
    { name: "Rest of NBA", labels: cats, values: [34.9, 40.4, 31.9, 7.7] },
  ], {
    x: 4.6, y: 1.7, w: W - M - 4.6, h: 4.9, barDir: "col", barGapWidthPct: 60,
    chartColors: [GOLD, "3A6BC4"],
    showTitle: true, title: "Three-point % by shot type", titleColor: MUTED, titleFontSize: 13, titleFontFace: "+mn-lt",
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: WHITE, dataLabelFontSize: 11, dataLabelFontFace: "+mn-lt", dataLabelFormatCode: "0.0",
    catAxisLabelColor: "DCE3EA", catAxisLabelFontSize: 12, catAxisLabelFontFace: "+mn-lt", catAxisLineShow: false,
    valAxisHidden: true, valAxisMaxVal: 55, valAxisMinVal: 0,
    valGridLine: { style: "none" }, catGridLine: { style: "none" },
    showLegend: true, legendPos: "t", legendColor: "DCE3EA", legendFontSize: 12, legendFontFace: "+mn-lt",
  });
  const x = M, w = 3.6;
  card(s, x, 1.75, w, 2.2, BLUE);
  s.addText("OFF THE DRIBBLE", { x: x + 0.3, y: 1.92, w: w - 0.6, h: 0.3, fontFace: "Arial", fontSize: 12, bold: true, color: GOLD, charSpacing: 2, margin: 0, isTextBox: true });
  s.addText("46.8%", { x: x + 0.3, y: 2.25, w: w - 0.6, h: 0.8, fontFace: "Arial Black", fontSize: 40, color: WHITE, margin: 0, isTextBox: true });
  s.addText("Curry vs 31.9% league: +14.9 points", { x: x + 0.3, y: 3.1, w: w - 0.6, h: 0.6, fontFace: "Arial", fontSize: 14, color: "DCE3EA", margin: 0, isTextBox: true, valign: "top" });
  card(s, x, 4.2, w, 1.35);
  s.addText([{ text: "42.0%  vs  35.1%", options: { fontFace: "Arial Black", fontSize: 20, color: WHITE, breakLine: true } },
             { text: "overall 3P%, Curry vs rest of NBA", options: { fontFace: "Arial", fontSize: 13, color: MUTED } }],
    { x: x + 0.3, y: 4.2, w: w - 0.6, h: 1.35, valign: "middle", margin: 0, isTextBox: true });
  s.addText("Made/missed was not used to cluster, so this is an independent check. Curry has only 6 deep threes, so that bar is not reliable.",
    { x, y: 5.75, w, h: 0.9, fontFace: "Arial", fontSize: 11, color: MUTED, margin: 0, isTextBox: true, valign: "top" });
}

// ---------- 9. Demo ----------
{
  const s = content("GOOGLE COLAB  ·  IPYWIDGETS", "Try it: live demo");
  figCard(s, "fig12_demo_example.png", M, 1.7, W - 2 * M, 3.75, 0.12);
  const inputs = [["26 ft", "shot distance"], ["4 ft", "defender distance"], ["9", "dribbles"]];
  inputs.forEach(([v, l], i) => {
    const x = M + i * 2.35;
    card(s, x, 5.75, 2.1, 0.95);
    s.addText([{ text: v, options: { fontFace: "Arial Black", fontSize: 20, color: WHITE, breakLine: true } },
               { text: l, options: { fontFace: "Arial", fontSize: 12, color: MUTED } }],
      { x: x + 0.2, y: 5.75, w: 1.8, h: 0.95, valign: "middle", margin: 0, isTextBox: true });
  });
  s.addText("→", { x: M + 3 * 2.35 - 0.1, y: 5.75, w: 0.7, h: 0.95, fontFace: "Arial Black", fontSize: 28, color: GOLD, align: "center", valign: "middle", margin: 0, isTextBox: true });
  card(s, M + 3 * 2.35 + 0.65, 5.75, W - M - (M + 3 * 2.35 + 0.65), 0.95, BLUE);
  s.addText([{ text: "OFF-THE-DRIBBLE THREE", options: { fontFace: "Arial Black", fontSize: 18, color: GOLD, breakLine: true } },
             { text: "K-Means assigns the new shot to a cluster", options: { fontFace: "Arial", fontSize: 12, color: WHITE } }],
    { x: M + 3 * 2.35 + 0.9, y: 5.75, w: 4.0, h: 0.95, valign: "middle", margin: 0, isTextBox: true });
}

// ---------- 10. Takeaways ----------
{
  const s = content("TAKEAWAYS", "What the model found");
  const pts = [
    ["4", "shot types", "League threes split into typical, wide-open, off-the-dribble and deep. K-Means gave the clearest groups."],
    ["1", "dense cloud", "DBSCAN found no gaps: NBA threes form one continuous cloud, not separate islands."],
    ["3×", "off the dribble", "Curry takes about three times the league share of off-the-dribble threes and makes 46.8%."],
  ];
  pts.forEach(([b, h, t], i) => {
    const y = 1.75 + i * 1.25;
    s.addText(b, { x: M, y, w: 1.2, h: 1.0, fontFace: "Arial Black", fontSize: 38, color: GOLD, margin: 0, isTextBox: true, valign: "middle" });
    s.addText([{ text: h.toUpperCase(), options: { fontFace: "Arial Black", fontSize: 15, color: WHITE, breakLine: true } },
               { text: t, options: { fontFace: "Arial", fontSize: 14, color: "DCE3EA" } }],
      { x: M + 1.35, y, w: 6.9, h: 1.05, margin: 0, isTextBox: true, valign: "middle" });
  });
  card(s, M, 5.6, 8.25, 1.05);
  s.addText([{ text: "LIMITS  ", options: { bold: true, color: GOLD, charSpacing: 2 } },
             { text: "Part of one season · only 3 features, no court location · small Curry samples in some clusters", options: { color: WHITE } }],
    { x: M + 0.3, y: 5.6, w: 7.7, h: 1.05, fontFace: "Arial", fontSize: 13, valign: "middle", margin: 0, isTextBox: true });
  s.addImage({ path: IMG + "curry_shooting.jpg", x: 9.35, y: 1.75, w: W - M - 9.35, h: 4.3,
    sizing: { type: "cover", w: W - M - 9.35, h: 4.3 }, altText: "Stephen Curry following through on a shot in warmups, 2017" });
  s.addText("QUESTIONS?", { x: 9.35, y: 6.1, w: W - M - 9.35, h: 0.5, fontFace: "Arial Black", fontSize: 24, color: GOLD, margin: 0, isTextBox: true, align: "right" });
  credit(s, "Photos: Keith Allison (CC BY-SA 2.0); Cyrus Saatsaz (CC BY-SA 4.0, this slide) · Wikimedia Commons", 5.5, 7.0, W - M - 0.8 - 5.5, "right");
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
