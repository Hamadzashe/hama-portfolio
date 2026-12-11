import { useEffect, useState } from "react";

const LINES = [
  { prompt: true, text: "whoami" },
  { prompt: false, text: "hamad · product & systems" },
  { prompt: true, text: "stack --watch" },
  { prompt: false, text: "typescript · javascript · python" },
  { prompt: true, text: "ship --env production" },
  { prompt: false, text: "interfaces compiled · waiting for next build" },
];

export default function Terminal() {
  const [shown, setShown] = useState(0);
  const [partial, setPartial] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(LINES.length);
      setPartial("");
      return;
    }

    let i = 0;
    let char = 0;
    let timer;

    function tick() {
      const line = LINES[i];
      if (!line) return;
      if (char <= line.text.length) {
        setPartial(line.text.slice(0, char));
        char += 1;
        timer = setTimeout(tick, line.prompt ? 38 : 16);
      } else {
        setShown((n) => n + 1);
        setPartial("");
        i += 1;
        char = 0;
        if (i < LINES.length) timer = setTimeout(tick, 420);
      }
    }

    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="terminal" aria-hidden>
      <div className="terminal-bar">
        <span />
        <span />
        <span />
        <em>session · build</em>
      </div>
      <div className="terminal-body">
        {LINES.slice(0, shown).map((line, idx) => (
          <p key={idx} className={line.prompt ? "cmd" : "out"}>
            {line.prompt ? <b>~/studio</b> : null}
            {line.prompt ? <span className="caret-sym">❯</span> : null}
            {line.text}
          </p>
        ))}
        {shown < LINES.length && (
          <p className={LINES[shown].prompt ? "cmd" : "out"}>
            {LINES[shown].prompt ? <b>~/studio</b> : null}
            {LINES[shown].prompt ? <span className="caret-sym">❯</span> : null}
            {partial}
            <span className="blink">▍</span>
          </p>
        )}
        {shown >= LINES.length && (
          <p className="cmd">
            <b>~/studio</b>
            <span className="caret-sym">❯</span>
            <span className="blink">▍</span>
          </p>
        )}
      </div>
    </div>
  );
}
