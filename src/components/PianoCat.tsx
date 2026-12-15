import { useEffect, useRef, type RefObject } from "react";

/* Sprite rows, one character per pixel, drawn from a photo of Paris: a long-haired,
   brindled tortie with a dark stripe down her nose and a golden ruff. k dark brown, m brown,
   o ginger, c cream, d shading, i ear tufts, n nose, e eye. */
const HEAD = [
  "..k..........k..",
  "..kk........kk..",
  "..kik......kik..",
  "..kiimkkkkmiik..",
  "..kmmokkkkommk..",
  "..koeeekkeeeok..",
  "..moeeekkeeeom..",
  "..kmeeekmeeemk..",
  "..kmmoonnoommk..",
  ".kmmmooccoommmk.",
  "..kmmoccccommk..",
];
const BODY = [
  ".kmkmocccoomkmk.",
  ".kkmooccoomkmkk.",
  ".kmkmooooomkkmk.",
  ".mkkmmooomkkmmk.",
  ".kmkkmmkmmkmkkk.",
  ".kkmkmdmmdmkmkk.",
  ".mkkmkdkmdkmkkm.",
  "..kkmcdccdcmkk..",
];
/** Fur behind the lower face, hidden while the head is upright, so a tilted head shows neck
   instead of the background. Same outline as the bottom rows of HEAD. */
const NECK = [
  "..kmkmmkkmmkmk..",
  ".kmkmmkkmmkmkmk.",
  "..kmkmookmmkmk..",
];
const NECK_TOP = 8;
const TAIL_DOWN = [
  "...................",
  "..................k",
  ".................kk",
  "................kmk",
  "...............kmk.",
  "..............kkk..",
];
const TAIL_UP = [
  "..................kk",
  ".................kmk",
  ".................km.",
  "................kmk.",
  "...............kmk..",
  "..............kkk...",
];

const WIDTH = 20;
const HEIGHT = HEAD.length + BODY.length;
/** Sprite rows, so the hero can keep its text clear of the cat. */
export const CAT_ROWS = HEIGHT;
const TAIL_TOP = HEIGHT - TAIL_DOWN.length;
/** The head turns around the neck, and looks out from between the eyes. */
const PIVOT = { x: 8, y: HEAD.length - 1 };
const GAZE = { x: 8, y: 6.5 };
/** Top-left pixel of each eye's middle cell; pupils move one pixel around it. */
const EYES = [5, 10];
const EYE_ROW = 6;
const MAX_TILT = 22;

const FILL: Record<string, string> = {
  k: "var(--cat-dark)",
  m: "var(--cat-brown)",
  o: "var(--cat-ginger)",
  c: "var(--cat-cream)",
  d: "var(--cat-shade)",
  i: "var(--cat-ear)",
  n: "var(--cat-nose)",
  e: "var(--cat-eye)",
};
/** Closed eyelids: ginger fur with a dark line where the eye was. */
const LID = { fur: "var(--cat-ginger)", line: "var(--cat-shade)" };

/** Turns sprite rows into rects, merging horizontal runs of the same color. */
function pixels(rows: string[], top = 0) {
  return rows.flatMap((row, y) => {
    const runs: { x: number; w: number; c: string }[] = [];
    for (let x = 0; x < row.length; x++) {
      const c = row.charAt(x);
      if (c === ".") continue;
      const last = runs[runs.length - 1];
      if (last && last.c === c && last.x + last.w === x) last.w++;
      else runs.push({ x, w: 1, c });
    }
    return runs.map(({ x, w, c }) => (
      <rect key={`${y}-${x}`} x={x} y={y + top} width={w} height={1} fill={FILL[c]} />
    ));
  });
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** A cat sitting on the keys that keeps its eyes on the ball. */
export default function PianoCat({ ballRef }: { ballRef: RefObject<HTMLElement | null> }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const pupilRefs = useRef<(SVGRectElement | null)[]>([]);

  useEffect(() => {
    const svg = svgRef.current;
    const head = headRef.current;
    if (!svg || !head) return;

    let tilt = 0;
    let frame = 0;
    let last = 0;

    const update = (now: number, ease: boolean) => {
      const ball = ballRef.current?.getBoundingClientRect();
      const cat = svg.getBoundingClientRect();
      if (!ball || cat.width === 0) return;

      const unit = cat.width / WIDTH;
      const dx = ball.left + ball.width / 2 - (cat.left + GAZE.x * unit);
      const dy = ball.top + ball.height / 2 - (cat.top + GAZE.y * unit);

      // Degrees away from straight up; the head leans a fraction of the way toward the ball.
      const angle = (Math.atan2(dx, -dy) * 180) / Math.PI;
      const target = clamp(angle * 0.35, -MAX_TILT, MAX_TILT);
      const dt = last ? Math.min(now - last, 100) / 1000 : 1;
      tilt = ease ? tilt + (target - tilt) * (1 - Math.exp(-dt * 10)) : target;
      last = now;
      head.setAttribute("transform", `rotate(${tilt.toFixed(2)} ${PIVOT.x} ${PIVOT.y})`);

      const length = Math.hypot(dx, dy) || 1;
      const px = Math.round(clamp((dx / length) * 1.6, -1, 1));
      const py = Math.round(clamp((dy / length) * 1.6, -1, 1));
      pupilRefs.current.forEach((pupil, i) => {
        pupil?.setAttribute("x", String((EYES[i] ?? 0) + px));
        pupil?.setAttribute("y", String(EYE_ROW + py));
      });
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      update(0, false);
      return;
    }

    const tick = (now: number) => {
      update(now, true);
      frame = requestAnimationFrame(tick);
    };
    // Only track the ball while the cat is on screen.
    const observer = new IntersectionObserver((entries) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entries.some((entry) => entry.isIntersecting)) frame = requestAnimationFrame(tick);
    });
    observer.observe(svg);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ballRef]);

  return (
    <svg
      ref={svgRef}
      className="pianoCat"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      shapeRendering="crispEdges"
    >
      <g className="catTail catTailDown">{pixels(TAIL_DOWN, TAIL_TOP)}</g>
      <g className="catTail catTailUp">{pixels(TAIL_UP, TAIL_TOP)}</g>
      <g>
        {pixels(NECK, NECK_TOP)}
        {pixels(BODY, HEAD.length)}
      </g>
      <g ref={headRef}>
        {pixels(HEAD)}
        {EYES.map((x, i) => (
          <rect
            key={x}
            ref={(el) => {
              pupilRefs.current[i] = el;
            }}
            x={x}
            y={EYE_ROW}
            width={1}
            height={1}
            fill="var(--bg)"
          />
        ))}
        <g className="catLids">
          {EYES.map((x) => (
            <g key={x}>
              <rect x={x - 1} y={EYE_ROW - 1} width={3} height={3} fill={LID.fur} />
              <rect x={x - 1} y={EYE_ROW} width={3} height={1} fill={LID.line} />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
