import { useRouter } from "next/router";
import { useEffect } from "react";
import { AuthForm } from "@/components/AuthForm";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const username = localStorage.getItem("chatverse_username");
    if (username) {
      router.replace("/chat");
    }
  }, [router]);

  const handleAuth = (username: string) => {
    if (!username) return;
    localStorage.setItem("chatverse_username", username);
    router.push("/chat");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-sky-50 px-4 py-10 sm:px-6 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-8">
          <div className="max-w-xl space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-brand-500">ChatVerse</p>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Launch your modern chat experience.
            </h1>
            <p className="text-lg leading-8 text-slate-600">
              Build a stylish, responsive chat app with live messaging, status updates, and group conversations.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 shadow-soft">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Realtime</p>
              <p className="mt-3 text-xl font-semibold text-slate-900">Socket.io communication</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-soft">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Design</p>
              <p className="mt-3 text-xl font-semibold text-slate-900">Clean Tailwind interface</p>
            </div>
          </div>
        </div>
        <AuthForm onSubmit={handleAuth} />
      </div>
    </main>
  );
}
