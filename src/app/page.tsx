import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  return (
    <div className="flex flex-1 flex-col p-6 sm:p-10">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Dashboard</h1>
          <p className="text-sm text-zinc-500">
            Khush aamdeed, {session.user?.name || session.user?.email}
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-5">
          <p className="text-sm text-zinc-500">Open Requirements</p>
          <p className="mt-1 text-3xl font-semibold text-zinc-900">—</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-5">
          <p className="text-sm text-zinc-500">Orders due this week</p>
          <p className="mt-1 text-3xl font-semibold text-zinc-900">—</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-5">
          <p className="text-sm text-zinc-500">Overdue follow-ups</p>
          <p className="mt-1 text-3xl font-semibold text-zinc-900">—</p>
        </div>
      </div>

      <p className="mt-10 text-sm text-zinc-400">
        Phase 1 foundation ready: MongoDB models, login, and PWA scaffold are in place.
        Requirement / Compare Rates / Order screens come next.
      </p>
    </div>
  );
}
