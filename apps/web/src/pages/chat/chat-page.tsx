import { useEffect, useRef, useState, type FormEvent } from 'react';
import { LuArrowUp, LuCar, LuPhone } from 'react-icons/lu';
import { Avatar } from '../../components/avatar';
import { BackButton } from '../../components/back-button';
import { activeTrip, initialChatMessages, quickReplies, type ChatMessage } from '../../lib/dili-mock';
import { formatClock } from '../../lib/format';

export function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [draft, setDraft] = useState('');
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages]);

  function sendMessage(rawText: string) {
    const text = rawText.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `chat-${Date.now()}-${prev.length}`,
        from: 'me',
        text,
        time: formatClock(),
      },
    ]);
    setDraft('');
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage(draft);
  }

  return (
    <div className="flex h-dvh justify-center bg-dili-bg">
      <div className="flex h-dvh w-full max-w-[480px] flex-col overflow-hidden bg-white lg:border-x lg:border-dili-border">
        <header className="flex shrink-0 items-center gap-3 border-b border-dili-border bg-white px-4 py-3.5">
          <BackButton to="/trip" label="Volver al viaje" tone="surface" />
          <Avatar name={activeTrip.driver.name} size="md" status />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-semibold leading-tight text-dili-ink">
              {activeTrip.driver.name}
            </p>
            <p className="mt-0.5 truncate text-[11.5px] text-dili-muted">
              En camino · {activeTrip.etaMinutes} min · Kia Picanto
            </p>
          </div>
          <button
            type="button"
            aria-label={`Llamar a ${activeTrip.driver.name}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-dili-yellow text-dili-dark transition-colors hover:bg-dili-yellow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-dark focus-visible:ring-offset-2"
          >
            <LuPhone className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
          </button>
        </header>

        <div className="shrink-0 px-4 pt-3.5">
          <div className="flex items-center gap-2.5 rounded-2xl bg-dili-surface px-3.5 py-3">
            <LuCar className="h-[18px] w-[18px] shrink-0 text-dili-ink" strokeWidth={1.9} aria-hidden="true" />
            <p className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-dili-ink">
              {activeTrip.destination}
            </p>
            <span className="shrink-0 rounded-full bg-dili-yellow px-2.5 py-1 text-[11px] font-bold leading-none tracking-[0.02em] text-dili-dark tabular-nums">
              {activeTrip.driver.plate}
            </span>
          </div>
        </div>

        <div
          ref={listRef}
          role="log"
          aria-live="polite"
          aria-label="Mensajes con el conductor"
          className="flex-1 overflow-y-auto px-4 pb-4 pt-4"
        >
          <p className="text-center text-[12px] font-medium text-dili-muted">Hoy</p>
          <ol className="mt-4 space-y-3">
            {messages.map((message) => {
              const mine = message.from === 'me';
              return (
                <li
                  key={message.id}
                  className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[82%] px-4 py-2.5 text-[14px] leading-snug text-dili-ink ${
                      mine
                        ? 'rounded-[18px] rounded-br-[4px] bg-dili-yellow'
                        : 'rounded-[18px] rounded-bl-[4px] bg-dili-surface'
                    }`}
                  >
                    {message.text}
                  </div>
                  <span className="mt-1 px-1 text-[11px] tabular-nums text-dili-muted">
                    {message.time}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="shrink-0 border-t border-dili-border/70 bg-white pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
          <div
            aria-label="Respuestas rápidas"
            className="flex gap-2 overflow-x-auto px-4 pb-2.5 no-scrollbar"
          >
            {quickReplies.map((reply) => (
              <button
                key={reply}
                type="button"
                onClick={() => sendMessage(reply)}
                className="h-9 shrink-0 rounded-full border border-dili-border bg-white px-3.5 text-[12.5px] font-medium text-dili-ink transition-colors hover:bg-dili-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-yellow focus-visible:ring-offset-2"
              >
                {reply}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="relative px-4">
            <label className="block">
              <span className="sr-only">Escribe un mensaje</span>
              <input
                type="text"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Escribe un mensaje..."
                autoComplete="off"
                className="h-[54px] w-full rounded-full bg-dili-surface pl-5 pr-16 text-[14px] text-dili-ink outline-none transition-shadow placeholder:text-dili-muted focus:ring-2 focus:ring-dili-yellow"
              />
            </label>
            <button
              type="submit"
              aria-label="Enviar mensaje"
              disabled={!draft.trim()}
              className="absolute right-[22px] top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-dili-yellow text-dili-dark transition-colors hover:bg-dili-yellow-hover disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dili-dark focus-visible:ring-offset-2"
            >
              <LuArrowUp className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
