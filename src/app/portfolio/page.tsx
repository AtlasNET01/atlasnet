export const metadata = { title: "Portfolio — AtlasNet" };

const items = [
  { title: "Double A Truck Wash", summary: "Booking-focused site for a mobile truck wash.", url: "#" },
  { title: "Tempe Fitness", summary: "Lead-gen site with class schedule embed.", url: "#" }
];

export default function PortfolioPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-8">Recent Work</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {items.map((it, i) => (
          <a key={i} href={it.url} className="group border rounded-2xl p-5 hover:bg-gray-50">
            <h2 className="font-semibold text-lg group-hover:underline">{it.title}</h2>
            <p className="text-sm text-gray-600 mt-1">{it.summary}</p>
          </a>
        ))}
      </div>
    </main>
  );
}
