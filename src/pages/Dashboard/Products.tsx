

const Products = () => {
    return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#05070f_0%,#0b1220_35%,#111827_75%,#05070f_100%)] text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Products</h1>
            <p className="text-sm text-slate-400">Manage inventory and pricing</p>
          </div>
          <button
            type="button"
            className="rounded-2xl bg-[linear-gradient(90deg,#34d399_0%,#60a5fa_100%)] px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/10"
          >
            + Add product
          </button>
        </div>

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <input
              placeholder="Search products..."
              className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm outline-none placeholder:text-slate-600 focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-400/10 sm:max-w-md"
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
              { name: "Whey Protein 1kg", price: "$39", tag: "Protein" },
              { name: "Creatine Monohydrate", price: "$19", tag: "Supplements" },
              { name: "Shaker Bottle", price: "$9", tag: "Accessories" },
              { name: "Vitamin D3", price: "$12", tag: "Vitamins" },
              { name: "Energy Bar Pack", price: "$14", tag: "Snacks" },
              { name: "Starter Bundle", price: "$59", tag: "Bundles" },
            ].map((p) => (
              <div
                key={p.name}
                className="rounded-3xl border border-white/10 bg-slate-950/30 p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-base font-semibold">{p.name}</p>
                    <p className="mt-1 text-xs text-slate-500">{p.tag}</p>
                  </div>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-slate-200">
                    {p.price}
                  </span>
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

export default Products