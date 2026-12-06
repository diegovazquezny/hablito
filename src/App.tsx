import { useEffect, useRef, useState } from "react";
import { conversations } from "./conversations";
import { audioPath, speakerAt, voiceAt, type Conversation } from "./lib/conversation";
import { speak } from "./lib/speak";

export function App() {
  const [active, setActive] = useState<Conversation | null>(null);

  if (!active) {
    return (
      <main className="picker">
        <h1>Hablito</h1>
        <p className="subtitle">Practice Spanish conversations out loud.</p>
        <ul>
          {conversations.map((c) => (
            <li key={c.metadata.id}>
              <button onClick={() => setActive(c)}>
                <span className="title">{c.metadata.title}</span>
                <span className="meta">
                  {c.metadata.level} · {c.metadata.firstSpeaker === "bot" ? "Bot" : "You"} start
                </span>
              </button>
            </li>
          ))}
        </ul>
      </main>
    );
  }

  return <ConversationView key={active.metadata.id} convo={active} onExit={() => setActive(null)} />;
}

function ConversationView({ convo, onExit }: { convo: Conversation; onExit: () => void }) {
  // Index of the line currently being spoken (by bot or user).
  const [index, setIndex] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const stopRef = useRef<(() => void) | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const lines = convo.conversation;
  const done = index >= lines.length;
  const currentSpeaker = done ? null : speakerAt(convo, index);

  const play = (i: number, onEnd?: () => void) => {
    stopRef.current?.();
    setSpeaking(true);
    stopRef.current = speak(
      {
        src: import.meta.env.BASE_URL + audioPath(convo, i),
        text: lines[i],
        languageCode: voiceAt(convo, i).languageCode,
        // Browser-voice fallback only: lower pitch so the two speakers sound different.
        pitch: speakerAt(convo, i) === "user" ? 0.8 : 1.1,
      },
      () => {
        setSpeaking(false);
        onEnd?.();
      },
    );
  };

  // When it's the bot's turn, speak the line, then hand the turn to the user.
  useEffect(() => {
    if (currentSpeaker !== "bot") return;
    play(index, () => setIndex((i) => i + 1));
    return () => stopRef.current?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [index]);

  // Transcript: everything already said, plus the bot's line while it is speaking it.
  const visibleCount = currentSpeaker === "bot" ? index + 1 : index;

  return (
    <main className="chat">
      <header>
        <button className="link" onClick={onExit}>
          ← Back
        </button>
        <h2>{convo.metadata.title}</h2>
      </header>

      <section className="transcript">
        {lines.slice(0, visibleCount).map((text, i) => {
          const who = speakerAt(convo, i);
          return (
            <div key={i} className={`bubble ${who}`}>
              <span>{text}</span>
              <button
                className="replay"
                aria-label={who === "bot" ? "Replay" : "Hear how this sounds"}
                disabled={speaking}
                onClick={() => play(i)}
              >
                🔊
              </button>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </section>

      <footer className="turn">
        {done ? (
          <>
            <p className="prompt-label">¡Muy bien! Conversation complete.</p>
            <div className="actions">
              <button onClick={() => setIndex(0)}>Start over</button>
              <button className="secondary" onClick={onExit}>
                Pick another
              </button>
            </div>
          </>
        ) : currentSpeaker === "user" ? (
          <>
            <p className="prompt-label">Your turn, say:</p>
            <p className="prompt">
              {lines[index]}
              <button
                className="replay"
                aria-label="Hear how this sounds"
                disabled={speaking}
                onClick={() => play(index)}
              >
                🔊
              </button>
            </p>
            <button onClick={() => setIndex(index + 1)}>I'm done ✓</button>
          </>
        ) : (
          <p className="prompt-label">{speaking ? "Bot is speaking…" : "…"}</p>
        )}
      </footer>
    </main>
  );
}
