export type ScenarioId =
  | "roundabout"
  | "intersection"
  | "lane-change"
  | "parallel-parking"
  | "road-signs";

export type Scenario = {
  id: ScenarioId;
  title: string;
  caption: string;
  revealLabel: string;
  revealText: string;
};

export const scenarios: Scenario[] = [
  {
    id: "roundabout",
    title: "Roundabouts",
    caption:
      "Approaching a roundabout, you give way to traffic already circulating — from your right in Australia.",
    revealLabel: "Show the give-way path",
    revealText:
      "Watch the lime path: that's the traffic already on the roundabout. Wait for a gap, then enter and signal on exit.",
  },
  {
    id: "intersection",
    title: "Intersections",
    caption:
      "At an uncontrolled intersection, the basic give-way rule applies: give way to your right, unless signs or lights say otherwise.",
    revealLabel: "Show who gives way",
    revealText:
      "The lime arrow is the vehicle with right of way. Everyone else waits their turn, even if they arrived first.",
  },
  {
    id: "lane-change",
    title: "Lane Changes",
    caption:
      "Mirror, blind spot, signal, then move — in that order, every time, even when the lane looks clear.",
    revealLabel: "Show the check sequence",
    revealText:
      "The highlighted zones are what you check before committing: mirror, shoulder-check blind spot, then signal at least 3 seconds before moving.",
  },
  {
    id: "parallel-parking",
    title: "Parallel Parking",
    caption:
      "Line up level with the front car, reverse at a steady angle, then straighten once your rear wheel clears its bumper.",
    revealLabel: "Show the reverse line",
    revealText:
      "The lime curve is the path your rear wheels trace. Small steering corrections beat one big turn.",
  },
  {
    id: "road-signs",
    title: "Road Signs",
    caption:
      "Triangle signs warn, circles instruct, and rectangles inform — shape carries meaning as much as colour does.",
    revealLabel: "Show what each shape means",
    revealText:
      "Warning (triangle), regulatory (circle/octagon), and information (rectangle) — recognising the shape is faster than reading the words.",
  },
];
