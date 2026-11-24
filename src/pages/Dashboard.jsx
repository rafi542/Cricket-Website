import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";

const RedesignedDashboard = () => {
  const [activeView, setActiveView] = useState("overview");
  const [currentUser, setCurrentUser] = useState({
    name: "Fanzone Member",
    email: "member@cricketbuzz.com",
  });

  useEffect(() => {
    const savedUser = localStorage.getItem("cricketbuzzCurrentUser");
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch {
        // Keep the default profile values if saved data is invalid.
      }
    }
  }, []);

  const firstName = currentUser.name?.split(" ")[0] || "Member";
  const initials = currentUser.name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "FM";

  const stats = [
    { label: "Matches attended", value: "03", icon: "◉", accent: "text-emerald-400" },
    { label: "Reviews written", value: "00", icon: "★", accent: "text-orange-400" },
    { label: "Loyalty points", value: "1.2K", icon: "◆", accent: "text-cyan-400" },
    { label: "Fanzone rank", value: "41K", icon: "♜", accent: "text-violet-400" },
  ];

  const navItems = [
    { id: "overview", label: "Overview", icon: "▦" },
    { id: "profile", label: "My Profile", icon: "◉" },
  ];

  return (
    <main className="min-h-[calc(100vh-80px)] bg-[#071a25] text-slate-100">
      <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 flex items-center justify-between rounded-2xl border border-white/5 bg-[#0b2635] px-5 py-4 shadow-xl shadow-black/10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">Overview</p>
            <h1 className="mt-1 text-2xl font-black sm:text-3xl">Good to see you, {firstName}</h1>
          </div>
          <button className="hidden items-center gap-3 rounded-xl border border-amber-400/30 bg-[#102e3d] px-4 py-2.5 font-bold text-amber-400 sm:flex">
            <span>♕</span> Fan Member
          </button>
        </header>

        <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="h-fit rounded-2xl border border-white/5 bg-[#0b2635] p-3 shadow-xl shadow-black/10">
            <div className="mb-3 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">My Fanzone</div>
            <nav className="space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveView(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-bold transition ${
                    activeView === item.id
                      ? "border border-white/10 bg-[#102f3f] text-amber-400 shadow-lg shadow-black/10"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3"><span className="text-lg">{item.icon}</span>{item.label}</span>
                  {activeView === item.id && <span>›</span>}
                </button>
              ))}
            </nav>
          </aside>

          {activeView === "overview" ? (
            <section className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                  <article key={stat.label} className="rounded-2xl border border-white/5 bg-[#0b2635] p-5 shadow-lg shadow-black/10">
                    <div className="flex items-start justify-between">
                      <p className="text-3xl font-black text-amber-400">{stat.value}</p>
                      <span className={`text-xl ${stat.accent}`}>{stat.icon}</span>
                    </div>
                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-slate-400">{stat.label}</p>
                  </article>
                ))}
              </div>

              <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,.75fr)]">
                <article className="rounded-2xl border border-white/5 bg-[#0b2635] p-5 sm:p-6">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-400">Next up · Home</p>
                  <h2 className="mt-3 text-2xl font-black">Chattogram Titans vs Sylhet Strikers</h2>
                  <div className="mt-4 flex flex-wrap gap-5 text-sm text-slate-300">
                    <span>◷ Sat, 12 Jul 2026 · 7:00 PM</span>
                    <span>⌖ Titans Arena</span>
                  </div>
                  <div className="mt-6 flex items-center gap-3">
                    <button className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-amber-300">Manage RSVP</button>
                    <button className="rounded-xl border border-white/10 px-5 py-3 text-sm font-bold text-slate-300 transition hover:bg-white/5">Match details</button>
                  </div>
                </article>

                <article className="rounded-2xl border border-white/5 bg-[#0b2635] p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-400">Fan profile</p>
                    <button onClick={() => setActiveView("profile")} className="text-sm font-bold text-amber-400">Edit ›</button>
                  </div>
                  <div className="mt-5 flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-amber-400 bg-[#071a25] text-xl font-black text-amber-400">{initials}</div>
                    <div>
                      <h3 className="text-lg font-black">{currentUser.name || "Fanzone Member"}</h3>
                      <span className="mt-2 inline-block rounded-md border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-400">♕ Fan Member</span>
                    </div>
                  </div>
                  <dl className="mt-6 space-y-4 text-sm">
                    <div className="flex justify-between border-b border-white/5 pb-3"><dt className="text-slate-400">Member since</dt><dd className="font-bold">2026</dd></div>
                    <div className="flex justify-between border-b border-white/5 pb-3"><dt className="text-slate-400">Tier</dt><dd className="font-bold">Fan</dd></div>
                    <div className="flex justify-between"><dt className="text-slate-400">Member ID</dt><dd className="font-bold">CTZ-{initials}-RJ3</dd></div>
                  </dl>
                </article>
              </div>
            </section>
          ) : (
            <section className="grid gap-6 xl:grid-cols-[300px_minmax(0,1fr)]">
              <article className="h-fit rounded-2xl border border-white/5 bg-[#0b2635] p-6">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-400">Fanzone Member</p>
                <h2 className="mt-3 text-2xl font-black">{currentUser.name || "Fanzone Member"}</h2>
                <div className="mt-6 flex h-24 w-24 items-center justify-center rounded-full border-2 border-amber-400 bg-[#071a25] text-3xl font-black text-amber-400">{initials}</div>
                <dl className="mt-6 space-y-4 text-sm">
                  <div className="flex justify-between border-b border-white/5 pb-3"><dt className="text-slate-400">Member since</dt><dd className="font-bold">2026</dd></div>
                  <div className="flex justify-between border-b border-white/5 pb-3"><dt className="text-slate-400">Tier</dt><dd className="font-bold">Fan</dd></div>
                  <div className="flex justify-between"><dt className="text-slate-400">Member ID</dt><dd className="font-bold">CTZ-{initials}-RJ3</dd></div>
                </dl>
              </article>

              <article className="rounded-2xl border border-white/5 bg-[#0b2635] p-5 sm:p-7">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-400">Edit Profile</p>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <label className="sm:col-span-2 text-sm font-bold text-amber-400">Full name
                    <input value={currentUser.name || ""} onChange={(event) => setCurrentUser((user) => ({ ...user, name: event.target.value }))} className="mt-2 w-full rounded-lg border border-white/5 bg-[#071a25] px-4 py-3.5 text-white outline-none transition focus:border-amber-400/60" />
                  </label>
                  <label className="text-sm font-bold text-amber-400">Email
                    <input value={currentUser.email || ""} onChange={(event) => setCurrentUser((user) => ({ ...user, email: event.target.value }))} className="mt-2 w-full rounded-lg border border-white/5 bg-[#071a25] px-4 py-3.5 text-white outline-none transition focus:border-amber-400/60" />
                  </label>
                  <label className="text-sm font-bold text-amber-400">Phone
                    <input placeholder="Add phone number" className="mt-2 w-full rounded-lg border border-white/5 bg-[#071a25] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:border-amber-400/60" />
                  </label>
                  <label className="text-sm font-bold text-amber-400">Favourite player
                    <input placeholder="Choose your favourite player" className="mt-2 w-full rounded-lg border border-white/5 bg-[#071a25] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:border-amber-400/60" />
                  </label>
                  <label className="text-sm font-bold text-amber-400">Fan bio
                    <textarea rows="4" placeholder="Tell fans about yourself" className="mt-2 w-full resize-none rounded-lg border border-white/5 bg-[#071a25] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:border-amber-400/60" />
                  </label>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    localStorage.setItem("cricketbuzzCurrentUser", JSON.stringify(currentUser));
                  }}
                  className="mt-6 w-full rounded-xl bg-rose-500 px-5 py-4 text-sm font-black text-white transition hover:bg-rose-400"
                >Save changes</button>
              </article>
            </section>
          )}
        </div>
      </div>
    </main>
  );
};

export default RedesignedDashboard;
