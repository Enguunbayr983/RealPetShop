export default async function BuyAnimal({ params }) {
  const { id } = await params;

  const data = await fetch(
    "https://amitad-api.ace-orgil.workers.dev/animals/" + id,
  );
  const animal = await data.json();

  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-sm">
        <p className="text-7xl">{animal.emoji}</p>
        <h1 className="mt-4 text-3xl font-bold text-slate-900">
          {animal.name}
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          {animal.typeName} · {animal.age} нас · {animal.gender}
        </p>

        <p className="mt-4 text-sm text-slate-700">{animal.description}</p>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <p className="rounded-full bg-amber-600 px-3 py-1 text-xs font-medium text-black">
            {animal.likes[0]}
          </p>
          <p className="rounded-full bg-amber-600 px-3 py-1 text-xs font-medium text-black">
            {animal.likes[1]}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <button className="w-full rounded-xl bg-orange-500 py-3 text-sm font-semibold text-white ">
            🏠 Buy
          </button>
          <button className="w-full rounded-xl border border-slate-200 bg-white py-3 text-sm font-semibold text-rose-500 ">
            ❤️ Save
          </button>
        </div>
      </div>
    </main>
  );
}
