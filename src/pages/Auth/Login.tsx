
const Login = () => {
  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#05070f_0%,#0b1220_35%,#111827_70%,#05070f_100%)] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
            <p className="mt-1 text-sm text-slate-400">Sign in to your dashboard</p>
          </div>

          <form className="space-y-3">
            <label className="block">
              <span className="text-xs text-slate-400">Email</span>
              <input
                type="email"
                placeholder="you@email.com"
                className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm outline-none placeholder:text-slate-600 focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-400/10"
              />
            </label>

            <label className="block">
              <span className="text-xs text-slate-400">Password</span>
              <input
                type="password"
                placeholder="••••••••"
                className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm outline-none placeholder:text-slate-600 focus:border-violet-400/60 focus:ring-4 focus:ring-violet-400/10"
              />
            </label>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-xs text-slate-400">
                <input type="checkbox" className="h-4 w-4 rounded border-white/20 bg-white/10" />
                Remember me
              </label>
              <button type="button" className="text-xs text-slate-300 hover:text-white">
                Forgot?
              </button>
            </div>

            <button
              type="button"
              className="w-full rounded-2xl bg-[linear-gradient(90deg,#34d399_0%,#22c55e_30%,#60a5fa_100%)] px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/10 active:scale-[0.99]"
            >
              Sign in
            </button>

            <p className="pt-2 text-center text-xs text-slate-400">
              New here? <span className="text-slate-200">Create an account</span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}


export default Login