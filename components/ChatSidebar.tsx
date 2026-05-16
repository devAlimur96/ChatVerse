import { ActiveUser } from "@/types";

type SidebarProps = {
  users: ActiveUser[];
  activeRoom: string;
  activeUserName: string;
  onSelectUser: (name: string) => void;
};

export function ChatSidebar({ users, activeRoom, activeUserName, onSelectUser }: SidebarProps) {
  return (
    <aside className="hidden w-full max-w-[320px] flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-soft lg:flex">
      <div className="space-y-2">
        <div className="text-xs uppercase tracking-[0.25em] text-slate-500">Active Users</div>
        <h2 className="text-2xl font-semibold text-slate-900">People online</h2>
      </div>
      <div className="space-y-2 overflow-y-auto pb-2">
        {users.map((user) => (
          <button
            key={user.id}
            onClick={() => onSelectUser(user.name)}
            className={`flex w-full items-center justify-between gap-3 rounded-3xl border px-4 py-3 text-left transition ${
              activeRoom === user.name ? "border-brand-500 bg-brand-50" : "border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-slate-100"
            }`}
          >
            <div>
              <p className="text-sm font-semibold text-slate-900">{user.name}</p>
              <p className="text-xs text-slate-500">{user.online ? "Available" : "Last seen"}</p>
            </div>
            <span className={`h-3.5 w-3.5 rounded-full ${user.online ? "bg-emerald-500" : "bg-slate-400"}`} />
          </button>
        ))}
      </div>
      <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-600">
        Group chat is open to all participants. Tap a user to start a private conversation.
      </div>
    </aside>
  );
}
