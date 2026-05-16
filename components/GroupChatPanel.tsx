import { ChatMessage } from "@/types";

type GroupChatPanelProps = {
  messages: ChatMessage[];
  selectedMember: string;
  onSelectGroup: () => void;
};

export function GroupChatPanel({ messages, selectedMember, onSelectGroup }: GroupChatPanelProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft lg:col-span-3">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Group Chat</p>
          <h2 className="text-2xl font-semibold text-slate-900">Community room</h2>
        </div>
        <button
          onClick={onSelectGroup}
          className="rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          {selectedMember ? "Back to Group" : "You are in Group"}
        </button>
      </div>
      <div className="space-y-4 max-h-[520px] overflow-y-auto pr-2">
        {messages.slice(-8).map((message) => (
          <div key={message.id} className="rounded-3xl border border-slate-200 p-4">
            <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
              <span className="font-semibold text-slate-900">{message.author}</span>
              <span>{message.createdAt}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-700">{message.content}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
