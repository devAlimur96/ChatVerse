import { ChatMessage } from "@/types";
import { MessageBubble } from "@/components/MessageBubble";
import { TypingIndicator } from "@/components/TypingIndicator";

type ChatWindowProps = {
  conversation: ChatMessage[];
  activeContact: string;
  selfName: string;
  typingUsers: string[];
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
};

export function ChatWindow({ conversation, activeContact, selfName, typingUsers, value, onChange, onSend }: ChatWindowProps) {
  return (
    <section className="flex min-h-[420px] flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-soft lg:col-span-7">
      <div className="mb-5 flex flex-col gap-2 rounded-3xl bg-slate-50 p-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Conversation</p>
          <h2 className="text-2xl font-semibold text-slate-900">{activeContact ? activeContact : "Global Community"}</h2>
        </div>
        <div className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
          {activeContact ? `Private chat with ${activeContact}` : "Everyone can join"}
        </div>
      </div>
      <div className="flex-1 space-y-4 overflow-y-auto pb-4 pr-2">
        {conversation.map((message) => (
          <MessageBubble key={message.id} message={message} own={message.author === selfName} />
        ))}
        {typingUsers.length > 0 && <TypingIndicator />}
      </div>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          rows={3}
          placeholder="Write a message..."
          className="min-h-[100px] w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:bg-white"
        />
        <button
          onClick={onSend}
          className="inline-flex shrink-0 items-center justify-center rounded-3xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Send message
        </button>
      </div>
    </section>
  );
}
