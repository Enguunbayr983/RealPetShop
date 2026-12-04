import Link from "next/link";

export default function AnimalCard({ animal }) {
  console.log(animal, "asdf");

  return (
    <Link
      href={"/" + animal.id}
      className="rounded-2xl bg-white p-6 text-center shadow"
    >
      <p className="text-5xl">{animal.emoji}</p>
      <p className="mt-2 font-semibold">{animal.name}</p>
      <div>
        <p className="text-gray-300 text-sm font-semibold">{animal.typeName}</p>
        <p className="text-gray-300 text-sm font-semibold">{animal.age}</p>
      </div>
    </Link>
  );
}
