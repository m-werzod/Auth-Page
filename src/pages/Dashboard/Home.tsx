

const Home = () => {
    return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#05070f_0%,#0b1220_35%,#111827_75%,#05070f_100%)] text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
            <p className="text-sm text-slate-400">Overview of your store performance</p>
          </div>
          <button
            type="button"
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-200 hover:bg-white/10"
          >
            Export
          </button>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Revenue", value: "$12,480", chip: "+8%" },
            { label: "Orders", value: "384", chip: "+12%" },
            { label: "Products", value: "72", chip: "+3" },
            { label: "Customers", value: "1,024", chip: "+21" },
          ].map((c) => (
            <div
              key={c.label}
              className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-400">{c.label}</p>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-slate-200">
                  {c.chip}
                </span>
              </div>
              <p className="mt-2 text-2xl font-semibold">{c.value}</p>
              <div className="mt-3 h-2 rounded-full bg-white/5">
                <div className="h-2 w-2/3 rounded-full bg-[linear-gradient(90deg,#34d399_0%,#60a5fa_100%)]" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-3 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold">Recent activity</h2>
              <button className="text-xs text-slate-400 hover:text-slate-200" type="button">
                View all
              </button>
            </div>
            <div className="mt-4 space-y-2">
              {["New order #1042", "Product updated: Protein Bar", "Category created: Supplements"].map(
                (t) => (
                  <div
                    key={t}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3"
                  >
                    <p className="text-sm text-slate-200">{t}</p>
                    <span className="text-xs text-slate-500">Just now</span>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <h2 className="text-base font-semibold">Quick actions</h2>
            <div className="mt-4 grid gap-2">
              {["Add product", "Add category", "Create discount"].map((t) => (
                <button
                  key={t}
                  type="button"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-slate-200 hover:bg-white/10"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home