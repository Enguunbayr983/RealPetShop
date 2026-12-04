import Link from "next/link";
import AnimalCard from "./components/AnimalCard";

const FILTERS = [
  { label: "Бүгд", type: "" },
  { label: "🐶 Нохой", type: "dog" },
  { label: "🐱 Муур", type: "cat" },
  { label: "🐰 Туулай", type: "rabbit" },
  { label: "🐦 Шувуу", type: "bird" },
];

const API = "https://amitad-api.ace-orgil.workers.dev";

export default async function Home({ searchParams }) {
  const { type } = await searchParams;

  const checktype = type ? `${API}/animals?type=${type}` : `${API}/animals`;

  const response = await fetch(checktype);
  const animals = await response.json();

  return (
    <main className="mx-auto max-w-2xl px-4 py-12 text-slate-900">
      <h1 className="text-4xl font-bold tracking-tight">Pet Shop</h1>

      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((filter) => (
          <Link
            key={filter.label}
            href={filter.type ? `/?type=${filter.type}` : "/"}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              (filter.type || "") === (type || "")
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            {filter.label}
          </Link>
        ))}
      </div>

      <div className="mt-6">
        <p className="text-sm text-slate-500">
          {animals.length} animals looking for family.
        </p>

        <div className="mt-4 grid grid-cols-3 gap-4">
          {animals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
      </div>
    </main>
  );
}
