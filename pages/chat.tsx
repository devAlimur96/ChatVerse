import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/router";
import { initSocket, getSocket } from "@/lib/socket";
import { ChatSidebar } from "@/components/ChatSidebar";
import { ChatWindow } from "@/components/ChatWindow";
import { GroupChatPanel } from "@/components/GroupChatPanel";
import type { ActiveUser, ChatMessage } from "@/types";

const initialCommunityMessages: ChatMessage[] = [
  {
    id: "welcome-1",
    author: "ChatVerse Bot",
    content: "Welcome! Send a message in Group Chat or choose someone from the sidebar.",
    createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    room: "Community",
  },
];

export default function Chat() {
  const router = useRouter();
  const [selfName, setSelfName] = useState("");
  const [connected, setConnected] = useState(false);
  const [users, setUsers] = useState<ActiveUser[]>([]);
  const [groupMessages, setGroupMessages] = useState<ChatMessage[]>(initialCommunityMessages);
  const [privateMessages, setPrivateMessages] = useState<Record<string, ChatMessage[]>>({});
  const [selectedContact, setSelectedContact] = useState("");
  const [draft, setDraft] = useState("");
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const typingTimeout = useRef<number | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const username = localStorage.getItem("chatverse_username");
    if (!username) {
      router.replace("/");
      return;
    }

    setSelfName(username);
    const socket = initSocket();

    socket.on("connect", () => {
      setConnected(true);
      socket.emit("join", { name: username });
    });

    socket.on("disconnect", () => {
      setConnected(false);
    });

    socket.on("users", (activeUsers: ActiveUser[]) => {
      setUsers(activeUsers);
    });

    socket.on("group-message", (message: ChatMessage) => {
      setGroupMessages((current: ChatMessage[]) => [...current, message]);
    });

    socket.on("private-message", (message: ChatMessage) => {
      const partner = message.author === username ? message.target ?? "" : message.author;
      if (!partner) return;

      setPrivateMessages((current: Record<string, ChatMessage[]>) => {
        const existing = current[partner] ?? [];
        return {
          ...current,
          [partner]: [...existing, message],
        };
      });
    });

    socket.on(
      "typing",
      ({ author, isTyping, target }: { author: string; isTyping: boolean; target?: string }) => {
        if (author === username) {
          return;
        }

        if (target && target !== username) {
          return;
        }

        setTypingUsers((current: string[]) => {
          if (isTyping) {
            return current.includes(author) ? current : [...current, author];
          }
          return current.filter((name: string) => name !== author);
        });
      }
    );

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("users");
      socket.off("group-message");
      socket.off("private-message");
      socket.off("typing");
    };
  }, [router]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [groupMessages, privateMessages, selectedContact]);

  const currentConversation = useMemo(() => {
    if (!selectedContact) {
      return groupMessages;
    }
    return privateMessages[selectedContact] ?? [];
  }, [groupMessages, privateMessages, selectedContact]);

  const handleTyping = (value: string) => {
    setDraft(value);
    const socket = getSocket();
    if (!socket) {
      return;
    }

    socket.emit("typing", {
      author: selfName,
      target: selectedContact || null,
      isTyping: Boolean(value.trim()),
    });

    if (typingTimeout.current) {
      window.clearTimeout(typingTimeout.current);
    }

    typingTimeout.current = window.setTimeout(() => {
      socket.emit("typing", {
        author: selfName,
        target: selectedContact || null,
        isTyping: false,
      });
    }, 1200);
  };

  const handleSend = () => {
    if (!draft.trim() || !selfName) {
      return;
    }

    const createdAt = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const message: ChatMessage = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      author: selfName,
      content: draft.trim(),
      createdAt,
      room: selectedContact ? "private" : "Community",
      target: selectedContact || undefined,
    };

    const socket = getSocket();
    if (selectedContact) {
      socket?.emit("private-message", message);
      setPrivateMessages((current) => {
        const existing = current[selectedContact] ?? [];
        return {
          ...current,
          [selectedContact]: [...existing, message],
        };
      });
    } else {
      socket?.emit("group-message", message);
      setGroupMessages((current) => [...current, message]);
    }

    setDraft("");
    socket?.emit("typing", {
      author: selfName,
      target: selectedContact || null,
      isTyping: false,
    });
  };

  const handleSelectUser = (name: string) => {
    setSelectedContact(name);
  };

  const handleSignOut = () => {
    localStorage.removeItem("chatverse_username");
    router.replace("/");
  };

  const sidebarUsers = users.filter((user: ActiveUser) => user.name !== selfName);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-brand-500">ChatVerse</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Live chat dashboard</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Real-time messaging, online status, group chat, and private conversations in one clean interface.
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-slate-900">{selfName}</p>
              <p className="text-sm text-slate-500">{connected ? "Connected" : "Offline"}</p>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Sign out
            </button>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <ChatSidebar users={sidebarUsers} activeRoom={selectedContact} activeUserName={selfName} onSelectUser={handleSelectUser} />
          <div className="space-y-6">
            <ChatWindow
              conversation={currentConversation}
              activeContact={selectedContact}
              selfName={selfName}
              typingUsers={typingUsers}
              value={draft}
              onChange={handleTyping}
              onSend={handleSend}
            />
            <GroupChatPanel messages={groupMessages} selectedMember={selectedContact} onSelectGroup={() => setSelectedContact("")} />
          </div>
        </div>
        <div ref={scrollRef} />
      </div>
    </main>
  );
}
