const path = require("path");
const pptxgen = require("pptxgenjs");
const {
  warnIfSlideHasOverlaps,
  warnIfSlideElementsOutOfBounds,
} = require("./pptx_helpers_local/layout");

const pptx = new pptxgen();
pptx.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 (16:9)
pptx.author = "OneManArmy";
pptx.company = "World Wide Vibes Hackathon";
pptx.subject = "Montgomery Pulse hackathon submission";
pptx.title = "Montgomery Pulse";
pptx.lang = "en-US";
pptx.theme = {
  headFontFace: "Aptos Display",
  bodyFontFace: "Aptos",
  lang: "en-US",
};

const C = {
  bg: "F4F7F5",
  panel: "FFFFFF",
  text: "1A2A24",
  muted: "4D655B",
  primary: "116149",
  accent: "DDEEE7",
};

function addBackground(slide) {
  slide.background = { color: C.bg };
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.35,
    line: { color: C.primary, transparency: 100 },
    fill: { color: C.primary },
  });
}

function addHeader(slide, title, subtitle) {
  slide.addText(title, {
    x: 0.7,
    y: 0.5,
    w: 9.4,
    h: 0.6,
    fontFace: "Aptos Display",
    fontSize: 28,
    bold: true,
    color: C.text,
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.7,
      y: 1.15,
      w: 11.7,
      h: 0.45,
      fontFace: "Aptos",
      fontSize: 14,
      color: C.muted,
    });
  }
}

function addPanel(slide, x, y, w, h, title) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.06,
    line: { color: "CFE1D9", pt: 1 },
    fill: { color: C.panel },
    shadow: {
      type: "outer",
      color: "8FA79B",
      blur: 1,
      angle: 45,
      distance: 1,
      opacity: 0.15,
    },
  });
  slide.addText(title, {
    x: x + 0.25,
    y: y + 0.15,
    w: w - 0.5,
    h: 0.35,
    fontFace: "Aptos",
    fontSize: 13,
    bold: true,
    color: C.primary,
  });
}

function addBullets(slide, items, opts) {
  const runs = items.map((text) => ({ text, options: { bullet: { indent: 16 } } }));
  slide.addText(runs, {
    x: opts.x,
    y: opts.y,
    w: opts.w,
    h: opts.h,
    fontFace: "Aptos",
    fontSize: opts.fontSize || 16,
    color: C.text,
    breakLine: true,
    paraSpaceAfterPt: opts.paraSpaceAfterPt || 11,
    margin: { left: 3, right: 3, top: 3, bottom: 3 },
    valign: "top",
  });
}

function finalizeSlide(slide) {
  warnIfSlideHasOverlaps(slide, pptx);
  warnIfSlideElementsOutOfBounds(slide, pptx);
}

// Slide 1: Title
{
  const slide = pptx.addSlide();
  addBackground(slide);

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.7,
    y: 1.25,
    w: 11.95,
    h: 4.65,
    rectRadius: 0.08,
    line: { color: "D8E8E0", pt: 1 },
    fill: { color: C.panel },
  });

  slide.addText("Montgomery Pulse", {
    x: 1.15,
    y: 2.0,
    w: 11.0,
    h: 0.9,
    fontFace: "Aptos Display",
    fontSize: 46,
    bold: true,
    color: C.primary,
    align: "left",
  });

  slide.addText(
    "A simple civic dashboard that turns city services data into clear, actionable insight.",
    {
      x: 1.15,
      y: 3.0,
      w: 10.3,
      h: 1.0,
      fontFace: "Aptos",
      fontSize: 20,
      color: C.text,
      valign: "top",
    }
  );

  slide.addShape(pptx.ShapeType.rect, {
    x: 1.15,
    y: 4.55,
    w: 2.9,
    h: 0.62,
    line: { color: C.primary, transparency: 100 },
    fill: { color: C.accent },
  });
  slide.addText("Team: OneManArmy", {
    x: 1.33,
    y: 4.7,
    w: 2.6,
    h: 0.3,
    fontFace: "Aptos",
    fontSize: 13,
    bold: true,
    color: C.primary,
  });
  finalizeSlide(slide);
}

// Slide 2: Problem
{
  const slide = pptx.addSlide();
  addBackground(slide);
  addHeader(slide, "Problem", "Why public data is hard for citizens to use quickly");

  addPanel(slide, 0.7, 1.85, 6.0, 4.95, "What users face");
  addBullets(
    slide,
    [
      "City data exists, but dashboards often feel technical and fragmented.",
      "Residents struggle to understand what changed and what needs attention.",
      "Raw records rarely translate into clear next steps for everyday users.",
    ],
    { x: 1.0, y: 2.48, w: 5.45, h: 3.82, fontSize: 15 }
  );

  addPanel(slide, 6.95, 1.85, 5.68, 4.95, "Why this matters in Montgomery");
  addBullets(
    slide,
    [
      "Service transparency builds trust between residents and local government.",
      "Clear understanding helps communities discuss real problems using shared facts.",
      "Practical insight can improve engagement with city services and operations.",
    ],
    { x: 7.25, y: 2.48, w: 5.1, h: 3.82, fontSize: 15 }
  );
  finalizeSlide(slide);
}

// Slide 3: Solution
{
  const slide = pptx.addSlide();
  addBackground(slide);
  addHeader(slide, "Solution", "Montgomery Pulse turns city service records into understandable civic insight");

  addPanel(slide, 0.7, 1.9, 12.0, 4.85, "What the app delivers");
  addBullets(
    slide,
    [
      "Dataset selector focused on two city-service views: 311 requests and sanitation operations.",
      "Plain-language summary panel that explains key performance signals at a glance.",
      "Exactly 3 deterministic insight cards to surface trends, pressure points, and citizen impact.",
      "Ask Montgomery: quick prompts plus lightweight free-text Q&A with honest fallback behavior.",
    ],
    { x: 1.0, y: 2.48, w: 11.45, h: 3.75, fontSize: 15 }
  );
  finalizeSlide(slide);
}

// Slide 4: Demo / Value
{
  const slide = pptx.addSlide();
  addBackground(slide);
  addHeader(slide, "Demo / Value", "What users can do and why this MVP is practical");

  addPanel(slide, 0.7, 1.9, 5.85, 4.8, "In the demo");
  addBullets(
    slide,
    [
      "Switch datasets and immediately see updated summary and insight cards.",
      "Ask plain-language questions using prompts or typed input.",
      "Understand key service patterns without reading raw tables.",
    ],
    { x: 1.0, y: 2.48, w: 5.3, h: 3.72, fontSize: 15 }
  );

  addPanel(slide, 6.8, 1.9, 5.9, 4.8, "Why it works for hackathon judging");
  addBullets(
    slide,
    [
      "Improves transparency and public understanding of city operations.",
      "Deterministic and local-data based, so demos are stable and repeatable.",
      "Small scope, polished UX, and clear civic relevance in under 3 minutes.",
    ],
    { x: 7.1, y: 2.48, w: 5.35, h: 3.72, fontSize: 15 }
  );
  finalizeSlide(slide);
}

// Slide 5: Closing
{
  const slide = pptx.addSlide();
  addBackground(slide);
  addHeader(slide, "Closing", "Challenge fit, social impact, and future potential");

  addPanel(slide, 0.7, 1.9, 3.8, 4.8, "Challenge fit");
  addBullets(
    slide,
    [
      "Civic Access / City Services",
      "Montgomery-focused data framing",
      "Reliable MVP for live judging",
    ],
    { x: 0.95, y: 2.48, w: 3.3, h: 3.72, fontSize: 14 }
  );

  addPanel(slide, 4.75, 1.9, 3.85, 4.8, "Social impact");
  addBullets(
    slide,
    [
      "Makes public information easier to understand",
      "Supports informed civic conversations",
      "Encourages trust through transparency",
    ],
    { x: 5.0, y: 2.48, w: 3.35, h: 3.72, fontSize: 14 }
  );

  addPanel(slide, 8.85, 1.9, 3.85, 4.8, "Future potential");
  addBullets(
    slide,
    [
      "Add more city-service datasets",
      "Optional live data adapters later",
      "Portable model for other cities",
    ],
    { x: 9.1, y: 2.48, w: 3.35, h: 3.72, fontSize: 14 }
  );

  slide.addText("Thank you", {
    x: 10.65,
    y: 6.95,
    w: 1.65,
    h: 0.28,
    fontFace: "Aptos",
    fontSize: 12,
    color: C.muted,
    italic: true,
    align: "right",
  });
  finalizeSlide(slide);
}

async function build() {
  const outPath = path.join(__dirname, "Montgomery_Pulse_Hackathon_Deck.pptx");
  await pptx.writeFile({ fileName: outPath });
  console.log(`Deck written: ${outPath}`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
