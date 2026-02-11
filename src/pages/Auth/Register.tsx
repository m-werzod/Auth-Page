

const Register = () => {
   return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#05070f_0%,#0a0f1e_40%,#111827_75%,#05070f_100%)] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold tracking-tight">Create account</h1>
            <p className="mt-1 text-sm text-slate-400">Start managing your store</p>
          </div>

          <form className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs text-slate-400">First name</span>
                <input
                  placeholder="Sherzod"
                  className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm outline-none placeholder:text-slate-600 focus:border-sky-400/60 focus:ring-4 focus:ring-sky-400/10"
                />
              </label>
              <label className="block">
                <span className="text-xs text-slate-400">Last name</span>
                <input
                  placeholder="Usmonjonov"
                  className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm outline-none placeholder:text-slate-600 focus:border-sky-400/60 focus:ring-4 focus:ring-sky-400/10"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-xs text-slate-400">Email</span>
              <input
                type="email"
                placeholder="you@email.com"
                className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm outline-none placeholder:text-slate-600 focus:border-fuchsia-400/60 focus:ring-4 focus:ring-fuchsia-400/10"
              />
            </label>

            <label className="block">
              <span className="text-xs text-slate-400">Password</span>
              <input
                type="password"
                placeholder="Create a strong password"
                className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm outline-none placeholder:text-slate-600 focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-400/10"
              />
            </label>

            <button
              type="button"
              className="w-full rounded-2xl bg-[linear-gradient(90deg,#a78bfa_0%,#22c55e_35%,#38bdf8_100%)] px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-violet-500/10 active:scale-[0.99]"
            >
              Create account
            </button>

            <p className="pt-2 text-center text-xs text-slate-400">
              Already have an account? <span className="text-slate-200">Sign in</span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register