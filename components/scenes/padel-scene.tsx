"use client";
import type { Locale } from "@/content/experience";
import { POINTS, type Padel, REST, rally, scorePoint } from "@/lib/padel";
import { useEffect, useRef, useState } from "react";

const START: Padel = { points: [0, 0], games: [0, 0] };
const HOLD = 2000; // the same press that undoes a point on the real watch

const TEXT = {
  en: {
    title: "Keep score from your wrist.",
    intro:
      "PadelScore gives each team a watch. Press its button when you win a point, and the score goes live to every player’s phone and the TV on court. I’m building the scoreboard and the player website in Arabic and English, with player ratings across Jordan. It’s still in development, but you can try it here.",
    point: ["Point to us", "Point to them"],
    hint: "Wrong point? Hold the watch for two seconds to undo it.",
    start: "Love all. Your serve.",
    game: ["Game to us.", "Game to them."],
    golden: "Golden point. Next one takes it.",
    all: (n: string) => `${n} all.`,
    score: (us: string, them: string) => `${us}–${them}.`,
    undone: "Last point undone.",
    nothing: "Nothing to undo yet.",
    undo: "Undo the last point",
    teams: ["Us", "Them"],
    games: "Games",
    live: "Live on your phone",
  },
  ar: {
    title: "سجّل النتيجة من معصمك.",
    intro:
      "يعطي PadelScore كل فريق ساعة. اضغط زرها عندما تكسب نقطة، فتظهر النتيجة مباشرة على هواتف اللاعبين وشاشة الملعب. أبني لوحة النتائج وموقع اللاعبين بالعربية والإنجليزية، مع تصنيف للاعبين في أنحاء الأردن. ما زال قيد التطوير، لكن يمكنك تجربته هنا.",
    point: ["نقطة لنا", "نقطة لهم"],
    hint: "نقطة بالخطأ؟ اضغط على الساعة ثانيتين للتراجع عنها.",
    start: "صفر للفريقين. الإرسال لكم.",
    game: ["الشوط لنا.", "الشوط لهم."],
    golden: "نقطة ذهبية. من يكسبها يفوز بالشوط.",
    all: (n: string) => `${n} لكل فريق.`,
    score: (us: string, them: string) => `${us} لنا، ${them} لهم.`,
    undone: "تم التراجع عن آخر نقطة.",
    nothing: "لا توجد نقطة للتراجع عنها بعد.",
    undo: "تراجع عن آخر نقطة",
    teams: ["نحن", "هم"],
    games: "الأشواط",
    live: "مباشر على هاتفك",
  },
};

function call(t: (typeof TEXT)[Locale], { points: [us, them] }: Padel, won: boolean, side: number) {
  if (won) return t.game[side];
  if (us === 3 && them === 3) return t.golden;
  return us === them ? t.all(POINTS[us]) : t.score(POINTS[us], POINTS[them]);
}

export function PadelScene({ locale = "en" }: { locale?: Locale }) {
  const t = TEXT[locale];
  // Every score so far, so holding the watch can go back one.
  const [scores, setScores] = useState([START]);
  const match = scores[scores.length - 1];
  const [said, setSaid] = useState(t.start);
  // Bumped per side, so the digit that just scored replays its animation.
  const [hits, setHits] = useState([0, 0]);
  const [held, setHeld] = useState(false);
  const ball = useRef<SVGCircleElement>(null);
  const shadow = useRef<SVGEllipseElement>(null);
  const wrist = useRef<HTMLDivElement>(null);

  function point(side: 0 | 1) {
    const next = scorePoint(match, side);
    setScores([...scores, next]);
    setSaid(call(t, next, next.won, side));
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
    setSaid(scores.length > 1 ? t.undone : t.nothing);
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
          <h2 className="t-display-m">{t.title}</h2>
          <p>{t.intro}</p>
          <div className="buttons">
            <button type="button" className="btn is-paper" onClick={() => point(0)}>
              {t.point[0]}
            </button>
            <button type="button" className="btn is-ghost" onClick={() => point(1)}>
              {t.point[1]}
            </button>
          </div>
          <p className="t-display-s" aria-live="polite">
            {said}
          </p>
          <p>{t.hint}</p>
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
                  <span>{t.teams[0]}</span>
                  <span>{t.teams[1]}</span>
                </div>
                <div className="face-row score t-tile">
                  {match.points.map((p, i) => (
                    <b key={`${i}-${hits[i]}`} className={hits[i] ? "hit" : undefined}>
                      {POINTS[p]}
                    </b>
                  ))}
                </div>
                <div className="games">
                  {t.games} <b className="t-tile">{match.games.join("–")}</b>
                </div>
              </div>
              <div className="strap is-low" />
              <button
                type="button"
                className="hold"
                aria-label={t.undo}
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
            <span className="live-tag">{t.live}</span>
            {t.teams.map((name, i) => (
              <span key={name}>
                {name} <b className="t-tile">{POINTS[match.points[i]]}</b>
              </span>
            ))}
            <span>
              {t.games} <b className="t-tile">{match.games.join("–")}</b>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
