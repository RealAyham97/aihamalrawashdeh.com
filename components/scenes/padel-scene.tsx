"use client";
import { POINTS, type Padel, REST, rally, scorePoint } from "@/lib/padel";
import { useEffect, useRef, useState } from "react";

const START: Padel = { points: [0, 0], games: [0, 0] };
const HOLD = 2000; // the same press that undoes a point on the real watch

function call({ points: [us, them] }: Padel, won: boolean, side: number) {
  if (won) return `Game to ${side ? "them" : "us"}.`;
  if (us === 3 && them === 3) return "Golden point. Next one takes it.";
  return us === them ? `${POINTS[us]} all.` : `${POINTS[us]}–${POINTS[them]}.`;
}

export function PadelScene() {
  // Every score so far, so holding the watch can go back one.
  const [scores, setScores] = useState([START]);
  const match = scores[scores.length - 1];
  const [said, setSaid] = useState("Love all. Your serve.");
  // Bumped per side, so the digit that just scored replays its animation.
  const [hits, setHits] = useState([0, 0]);
  const [held, setHeld] = useState(false);
  const ball = useRef<SVGCircleElement>(null);
  const shadow = useRef<SVGEllipseElement>(null);
  const wrist = useRef<HTMLDivElement>(null);

  function point(side: 0 | 1) {
    const next = scorePoint(match, side);
    setScores([...scores, next]);
    setSaid(call(next, next.won, side));
    setHits(hits.map((n, i) => (i === side ? n + 1 : n)));
    navigator.vibrate?.(20);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // To the left, where the watch doesn't cover the court.
    const { path } = rally(side, -0.3 - Math.random() * 0.4);
    // Fades out as it leaves the court, then waits at the service line again.
    const opacity = (i: number) => (i > path.length - 6 ? (path.length - 1 - i) / 6 : 1);
    const move = (el: SVGElement | null, frame: (i: number) => string) => {
      for (const old of el?.getAnimations?.() ?? []) old.cancel();
      el?.animate(
        path.map((_, i) => ({ transform: frame(i), opacity: opacity(i) })),
        { duration: path.length * 26 },
      );
    };
    move(ball.current, (i) => {
      const { x, y, scale } = path[i];
      return `translate(${x - REST.x}px, ${y - REST.y}px) scale(${scale / REST.scale})`;
    });
    move(shadow.current, (i) => {
      const { x, ground, scale } = path[i];
      return `translate(${x - REST.x}px, ${ground - REST.y}px) scale(${scale / REST.scale})`;
    });
    wrist.current?.animate([{}, { transform: "translateY(-50%) rotate(-4deg) scale(1.06)" }, {}], {
      duration: 420,
      easing: "cubic-bezier(.2,1.6,.4,1)",
    });
  }

  function undo() {
    setHeld(false);
    setSaid(scores.length > 1 ? "Last point undone." : "Nothing to undo yet.");
    setScores((all) => (all.length > 1 ? all.slice(0, -1) : all));
    navigator.vibrate?.([20, 60, 20]);
  }
  // biome-ignore lint/correctness/useExhaustiveDependencies: a hold can't outlast a new score
  useEffect(() => {
    if (!held) return;
    const timer = setTimeout(undo, HOLD);
    return () => clearTimeout(timer);
  }, [held]);
  const release = () => setHeld(false);

  return (
    <section id="product" className="band is-night">
      <div className="two is-flipped wrap">
        <div className="copy">
          <h2 className="t-display-m">Keep score from your wrist.</h2>
          <p>
            PadelScore gives each team a watch. Press its button when you win a point, and the score
            goes live to every player’s phone and the TV on court. I’m building the scoreboard and
            the player website in Arabic and English, with player ratings across Jordan. It’s still
            in development, but you can try it here.
          </p>
          <div className="buttons">
            <button type="button" className="btn is-paper" onClick={() => point(0)}>
              Point to us
            </button>
            <button type="button" className="btn is-ghost" onClick={() => point(1)}>
              Point to them
            </button>
          </div>
          <p className="t-display-s" aria-live="polite">
            {said}
          </p>
          <p>Wrong point? Hold the watch for two seconds to undo it.</p>
        </div>
        <div>
          <div className="court">
            <svg viewBox="0 0 600 420" aria-hidden="true">
              <title>Padel court</title>
              <g fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="3">
                <path d="M150 40H450L560 390H40Z" />
                <path d="M93 220H507" strokeOpacity="1" strokeDasharray="4 5" />
                <path d="M131 100H469M62 320H538M300 100V320" />
              </g>
              <ellipse
                ref={shadow}
                className="ball"
                cx={REST.x}
                cy={REST.y}
                rx="9"
                ry="3.5"
                fill="var(--coal)"
                fillOpacity=".5"
              />
              <circle
                ref={ball}
                className="ball"
                cx={REST.x}
                cy={REST.y - 8}
                r="9"
                fill="var(--saffron)"
              />
            </svg>
            <div ref={wrist} className={held ? "wrist is-held" : "wrist"}>
              <div className="strap" />
              <div className="face" aria-hidden="true">
                <div className="face-row">
                  <span>Us</span>
                  <span>Them</span>
                </div>
                <div className="face-row score t-tile">
                  {match.points.map((p, i) => (
                    <b key={`${i}-${hits[i]}`} className={hits[i] ? "hit" : undefined}>
                      {POINTS[p]}
                    </b>
                  ))}
                </div>
                <div className="games">
                  Games <b className="t-tile">{match.games.join("–")}</b>
                </div>
              </div>
              <div className="strap is-low" />
              <button
                type="button"
                className="hold"
                aria-label="Undo the last point"
                onPointerDown={() => setHeld(true)}
                onPointerUp={release}
                onPointerLeave={release}
                onPointerCancel={release}
                onContextMenu={(e) => e.preventDefault()}
                // From a keyboard or screen reader there is no hold, only a click.
                onClick={(e) => e.detail === 0 && undo()}
              />
            </div>
          </div>
          <div className="live" aria-hidden="true">
            <span className="live-tag">Live on your phone</span>
            {["Us", "Them"].map((name, i) => (
              <span key={name}>
                {name} <b className="t-tile">{POINTS[match.points[i]]}</b>
              </span>
            ))}
            <span>
              Games <b className="t-tile">{match.games.join("–")}</b>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
