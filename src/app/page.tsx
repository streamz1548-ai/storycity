import StatsCard from "@/components/StatsCard";
import NewsCard from "@/components/NewsCard";

const stats = [
  { title: "Population", value: "50" },
  { title: "Businesses", value: "12" },
  { title: "Births Today", value: "3" },
  { title: "Economy", value: "Growing" },
];

const news = [
  "Emma opened a coffee shop.",
  "Jake proposed to Olivia.",
  "Three babies were born overnight.",
  "The city economy grew 2.8%.",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <header className="flex items-center justify-between border-b border-slate-800 pb-6">
          <h1 className="text-4xl font-bold">🌆 StoryCity</h1>

          <nav className="hidden gap-8 text-slate-300 md:flex">
            <a href="#">Citizens</a>
            <a href="#">News</a>
            <a href="#">Economy</a>
            <a href="#">About</a>
          </nav>

          <button className="rounded-xl bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500">
            Enter World
          </button>
        </header>

        <section className="mt-20">
          <h2 className="max-w-3xl text-6xl font-extrabold">
            A Living AI World That Never Sleeps.
          </h2>

          <p className="mt-6 max-w-2xl text-xl text-slate-400">
            Every citizen has dreams, careers, relationships, memories, and
            stories that continue every minute of every day.
          </p>
        </section>

        <section className="mt-20 grid gap-6 md:grid-cols-4">
          {stats.map((stat) => (
            <StatsCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
            />
          ))}
        </section>

        <section className="mt-20">
          <h2 className="mb-6 text-3xl font-bold">📰 Breaking News</h2>

          <div className="space-y-4">
            {news.map((headline) => (
              <NewsCard key={headline} headline={headline} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}