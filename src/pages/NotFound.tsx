

const NotFound = () => {
return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#05070f_0%,#0b1220_35%,#111827_75%,#05070f_100%)] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4">
        <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-8 text-center shadow-2xl backdrop-blur">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#60a5fa_0%,#a78bfa_45%,#34d399_100%)] text-slate-950">
            <span className="text-xl font-black">!</span>
          </div>

          <h1 className="text-5xl font-bold tracking-tight">404</h1>
          <p className="mt-2 text-base text-slate-300">Page not found</p>
          <p className="mt-2 text-sm text-slate-400">
            The page you’re looking for doesn’t exist or was moved.
          </p>

          <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <button
              type="button"
              className="rounded-2xl bg-[linear-gradient(90deg,#34d399_0%,#60a5fa_100%)] px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/10 active:scale-[0.99]"
            >
              Go Home
            </button>
            <button
              type="button"
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-200 hover:bg-white/10 active:scale-[0.99]"
            >
              Back
            </button>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/30 px-4 py-3 text-xs text-slate-500">
            Tip: check the URL path or your router routes.
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFound