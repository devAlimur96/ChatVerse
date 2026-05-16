import { ChatMessage } from "@/types";

type MessageBubbleProps = {
  message: ChatMessage;
  own?: boolean;
};

export function MessageBubble({ message, own = false }: MessageBubbleProps) {
  return (
    <div className={`group flex flex-col gap-2 ${own ? "items-end" : "items-start"}`}>
      <div className={`max-w-[85%] rounded-3xl p-4 shadow-soft ${own ? "bg-brand-500 text-white" : "bg-white text-slate-800"}`}>
        <div className="text-sm font-semibold tracking-wide">{message.author}</div>
        <p className="mt-2 whitespace-pre-wrap text-sm leading-6">{message.content}</p>
      </div>
      <span className={`text-[11px] ${own ? "text-slate-200" : "text-slate-500"}`}>
        {message.createdAt}
      </span>
    </div>
  );
}
