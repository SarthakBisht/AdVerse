import { useEffect, useRef, useState } from 'react';
import { useWorld } from '../state/store';

const EMOTES = ['👋', '🎉', '❤️', '😎', '🕶️', '🔥'];

export function HUD({ movementEnabled }: { movementEnabled: React.MutableRefObject<boolean> }) {
  const messages = useWorld((s) => s.messages);
  const pushMessage = useWorld((s) => s.pushMessage);
  const setEmote = useWorld((s) => s.setEmote);
  const setRentOpen = useWorld((s) => s.setRentOpen);
  const claimedCount = useWorld((s) => s.claimedCount);
  const toast = useWorld((s) => s.toast);

  const [text, setText] = useState('');
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    feedRef.current?.scrollTo({ top: feedRef.current.scrollHeight });
  }, [messages]);

  const send = () => {
    const t = text.trim();
    if (!t) return;
    pushMessage({ author: 'You', text: t, kind: 'me' });
    setText('');
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-10 select-none">
      {/* top-left brand + stats */}
      <div className="pointer-events-auto absolute left-4 top-4">
        <div className="text-2xl font-black tracking-widest text-neon-cyan drop-shadow-[0_0_8px_#19f0ff]">
          AD<span className="text-neon-pink">VERSE</span>
        </div>
        <div className="mt-1 flex gap-2 text-[11px] text-white/70">
          <span className="rounded bg-white/10 px-2 py-0.5">🎁 {claimedCount} claimed</span>
          <span className="rounded bg-white/10 px-2 py-0.5">🟢 5 online</span>
        </div>
      </div>

      {/* center toast */}
      {toast && (
        <div className="absolute left-1/2 top-6 -translate-x-1/2 rounded-full bg-black/80 px-5 py-2 text-sm font-bold text-neon-lime shadow-lg backdrop-blur">
          {toast}
        </div>
      )}

      {/* bottom-left chat */}
      <div className="pointer-events-auto absolute bottom-4 left-4 w-72">
        <div
          ref={feedRef}
          className="mb-2 max-h-44 overflow-y-auto rounded-lg bg-black/45 p-2 text-[12px] leading-snug backdrop-blur"
        >
          {messages.map((m) => (
            <div key={m.id} className="mb-0.5">
              <span
                className={
                  m.kind === 'me'
                    ? 'text-neon-cyan'
                    : m.kind === 'system'
                      ? 'text-neon-lime'
                      : 'text-neon-pink'
                }
              >
                {m.author}:
              </span>{' '}
              <span className="text-white/90">{m.text}</span>
            </div>
          ))}
        </div>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={() => (movementEnabled.current = false)}
          onBlur={() => (movementEnabled.current = true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') send();
          }}
          placeholder="Say something…"
          maxLength={120}
          className="w-full rounded-lg bg-black/55 px-3 py-2 text-[13px] text-white placeholder-white/40 outline-none ring-1 ring-white/10 focus:ring-neon-cyan"
        />
      </div>

      {/* bottom-right controls */}
      <div className="pointer-events-auto absolute bottom-4 right-4 flex flex-col items-end gap-2">
        <div className="flex gap-1">
          {EMOTES.map((e) => (
            <button
              key={e}
              onClick={() => setEmote(e)}
              className="rounded-lg bg-black/50 px-2.5 py-1.5 text-lg backdrop-blur transition hover:bg-white/15"
            >
              {e}
            </button>
          ))}
        </div>
        <button
          onClick={() => setRentOpen(true)}
          className="rounded-lg bg-neon-pink px-4 py-2 text-sm font-bold text-black shadow-[0_0_12px_#ff2bd1] transition hover:brightness-110"
        >
          🏙️ Rent a billboard
        </button>
        <div className="rounded-lg bg-black/40 px-3 py-1.5 text-[11px] text-white/60 backdrop-blur">
          <b className="text-white/80">WASD</b> fly · <b className="text-white/80">Space/Shift</b> up·down · <b className="text-white/80">drag</b> look · <b className="text-white/80">E</b> claim
        </div>
      </div>
    </div>
  );
}
