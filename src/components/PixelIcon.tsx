import type { InventoryItem } from "../types";

/* Sprite rows, one character per pixel: o outline, p paper, l text lines, f page fold,
   d rolled paper edge, r ribbon. Colors come from the .px-* classes in main.css. */
const SPRITES: Record<InventoryItem["icon"], string[]> = {
  page: [
    "oooooooo..",
    "opppppofo.",
    "opppppoffo",
    "oplllpoooo",
    "oppppppppo",
    "opllllllpo",
    "oppppppppo",
    "opllllllpo",
    "oppppppppo",
    "opllllpppo",
    "oppppppppo",
    "oooooooooo",
  ],
  diploma: [
    "............",
    ".oooorroooo.",
    "odppprrpppdo",
    "odppprrpppdo",
    "odppprrpppdo",
    ".oooorroooo.",
    "....rrrr....",
    "...rr..rr...",
    "..rr....rr..",
    "............",
  ],
};

/** Size of one sprite pixel, in CSS pixels. */
const SCALE = 3;

export default function PixelIcon({ icon }: { icon: InventoryItem["icon"] }) {
  const rows = SPRITES[icon];
  const width = Math.max(...rows.map((row) => row.length));
  const height = rows.length;
  return (
    <svg
      className="pixelIcon"
      width={width * SCALE}
      height={height * SCALE}
      viewBox={`0 0 ${width} ${height}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {rows.flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === "." ? null : <rect key={`${x},${y}`} className={`px-${cell}`} x={x} y={y} width={1} height={1} />,
        ),
      )}
    </svg>
  );
}
