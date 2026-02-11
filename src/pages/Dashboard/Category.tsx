

const Category = () => {
  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#05070f_0%,#0b1220_35%,#111827_75%,#05070f_100%)] text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Categories</h1>
            <p className="text-sm text-slate-400">Organize products for faster sales</p>
          </div>
          <button
            type="button"
            className="rounded-2xl bg-[linear-gradient(90deg,#60a5fa_0%,#a78bfa_45%,#34d399_100%)] px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/10"
          >
            + New category
          </button>
        </div>

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <input
              placeholder="Search categories..."
              className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm outline-none placeholder:text-slate-600 focus:border-sky-400/60 focus:ring-4 focus:ring-sky-400/10 sm:max-w-md"
            />
            <div className="flex gap-2">
              <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm hover:bg-white/10">
                Sort
              </button>
              <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm hover:bg-white/10">
                Filter
              </button>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "Supplements", items: 18 },
              { name: "Protein", items: 12 },
              { name: "Accessories", items: 9 },
              { name: "Snacks", items: 7 },
              { name: "Vitamins", items: 14 },
              { name: "Bundles", items: 6 },
            ].map((c) => (
              <div
                key={c.name}
                className="rounded-3xl border border-white/10 bg-slate-950/30 p-5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-base font-semibold">{c.name}</p>
                    <p className="mt-1 text-xs text-slate-500">{c.items} items</p>
                  </div>
                  <span className="h-10 w-10 rounded-2xl bg-[linear-gradient(135deg,#34d399_0%,#60a5fa_100%)] opacity-80" />
                </div>
                <div className="mt-4 flex gap-2">
                  <button className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10">
                    Edit
                  </button>
                  <button className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-rose-200 hover:bg-rose-500/10">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Category