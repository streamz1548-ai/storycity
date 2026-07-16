export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <header className="flex items-center justify-between">
          <h1 className="text-4xl font-bold tracking-tight">
            🌆 StoryCity
          </h1>

          <button className="rounded-xl bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500 transition">
            Enter World
          </button>
        </header>

        <section className="mt-20">
          <h2 className="text-6xl font-extrabold leading-tight max-w-3xl">
            A Living AI World That Never Sleeps.
          </h2>

          <p className="mt-6 max-w-2xl text-xl text-slate-400">
            Every citizen has goals, relationships, careers, businesses,
            families, and a story that continues even while you're away.
          </p>
        </section>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          {[
            ["Population", "50"],
            ["Businesses", "12"],
            ["Births Today", "3"],
            ["Economy", "Growing"],
          ].map(([title, value]) => (
            <div
              key={title}
              className="rounded-2xl bg-slate-900 border border-slate-800 p-6"
            >
              <div className="text-slate-400 text-sm">{title}</div>
              <div className="mt-2 text-3xl font-bold">{value}</div>
            </div>
          ))}
        </section>

        <section className="mt-20">
          <h3 className="text-3xl font-bold mb-6">
            📰 Breaking News
          </h3>

          <div className="space-y-4">
            {[
              "Emma opened a coffee shop.",
              "Jake proposed to Olivia.",
              "Three babies were born overnight.",
              "The city economy grew 2.8%.",
            ].map((news) => (
              <div
                key={news}
                className="rounded-xl border border-slate-800 bg-slate-900 p-5"
              >
                {news}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}