function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <span className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm font-medium text-emerald-300">
              Modern real estate, reimagined
            </span>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Find the home that feels like yours.
              </h1>
              <p className="max-w-2xl text-lg text-slate-300 sm:text-xl">
                Discover premium properties, curated neighborhoods, and seamless buying experiences with our expert team.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#"
                className="rounded-full bg-emerald-500 px-6 py-3 text-center font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Explore listings
              </a>
              <a
                href="#"
                className="rounded-full border border-slate-700 px-6 py-3 text-center font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-900"
              >
                Book a consultation
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur">
            <div className="rounded-2xl bg-gradient-to-br from-emerald-400/20 to-cyan-400/10 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Featured property</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Oceanview Residence</h2>
              <p className="mt-2 text-slate-300">
                4 bed • 3 bath • 3,200 sq ft • Sunset Bay
              </p>
              <div className="mt-6 flex items-end justify-between">
                <div>
                  <p className="text-sm text-slate-400">Starting at</p>
                  <p className="text-3xl font-semibold text-white">$1.24M</p>
                </div>
                <div className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-emerald-300">
                  New listing
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
