import { useRef, type CSSProperties } from "react";
import PianoCat from "./PianoCat";
import "../styles/pong.css";

/** Horizontal positions as a percentage of the court's width, mirrored around the center. */
const ARC_START = 10;
const ARC_END = 100 - ARC_START;
const PADDLE_INSET = 5;

const ARC_DOTS = 25;
export const KEY_COUNT = 52;
/** Whether each white key in an octave (C through B) has a black key to its right. */
const BLACK_KEYS = [true, true, false, true, true, true, false];

const keyAt = (percent: number) => Math.floor((percent / 100) * KEY_COUNT);
const START_KEY = keyAt(ARC_START);
const END_KEY = keyAt(ARC_END);

const arcDots = Array.from({ length: ARC_DOTS }, (_, i) => {
  const t = i / (ARC_DOTS - 1);
  return {
    x: ARC_START + (ARC_END - ARC_START) * t,
    // Height as a fraction of the apex: the parabola y = 4t(1 - t).
    y: 4 * t * (1 - t),
  };
});

const keys = Array.from({ length: KEY_COUNT }, (_, i) => ({
  hasBlack: i < KEY_COUNT - 1 && BLACK_KEYS[(i + 5) % BLACK_KEYS.length], // offset by 5 so keyboard starts with A, same as 88-key keyboard
  litClass: i === START_KEY ? " keyLitStart" : i === END_KEY ? " keyLitEnd" : "",
}));

const courtVars = {
  "--arc-start": `${ARC_START}%`,
  "--arc-end": `${ARC_END}%`,
  "--paddle-left": `${PADDLE_INSET}%`,
  "--paddle-right": `${100 - PADDLE_INSET}%`,
} as CSSProperties;

export default function PongCourt() {
  const ballRef = useRef<HTMLDivElement>(null);

  return (
    <div className="court" style={courtVars} aria-hidden="true">
      <div className="courtNotes courtEquations">
        <div>
          x(t) = x<sub>0</sub> + v<sub>x</sub>t
        </div>
        <div>
          y(t) = y<sub>0</sub> + v<sub>y</sub>t − ½gt²
        </div>
        <div>
          =&gt; y(x) = y<sub>0</sub> + (v<sub>y</sub>/v<sub>x</sub>)(x - x<sub>0</sub>) − ½g((x - x<sub>0</sub>)/v<sub>x</sub>)²
        </div>
      </div>
      <div className="courtNotes courtCode">
        <div>{"// euler step"}</div>
        <div>{"vy -= g * dt;"}</div>
        <div>{"x  += vx * dt;"}</div>
        <div>{"y  += vy * dt;"}</div>
      </div>

      {arcDots.map(({ x, y }) => (
        <span key={x} className="arcDot" style={{ "--x": `${x}%`, "--y": y } as CSSProperties} />
      ))}
      <div className="ballTrack">
        <div ref={ballRef} className="ball" />
      </div>
      <span className="paddle paddleLeft" />
      <span className="paddle paddleRight" />
      <PianoCat ballRef={ballRef} />

      <div className="keys">
        {keys.map(({ hasBlack, litClass }, i) => (
          <span key={i} className={`key${litClass}`}>
            {hasBlack && <span className="blackKey" />}
          </span>
        ))}
      </div>
    </div>
  );
}
