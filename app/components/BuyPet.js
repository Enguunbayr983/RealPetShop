import Link from "next/link";

export default function BuyPet({ animal }) {
  return (
    <div className="p-6 flex flex-col gap-3 max-w-sm mx-auto bg-white rounded-2xl shadow-md">
      <p className="font-bold text-sm text-gray-800">Your name</p>
      <input className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />

      <p className="font-bold text-sm text-gray-800">Phone</p>
      <input className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />

      <p className="font-bold text-sm text-gray-800">
        Why do you want to buy {animal.name}
      </p>
      <input className="w-full border border-gray-300 rounded-lg px-3 py-2 h-20 text-sm focus:outline-none focus:border-blue-500" />

      <input type="checkbox" className="w-4 h-4 accent-orange-500 mt-1" />

      <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 rounded-lg mt-2 transition">
        Adopt
      </button>
    </div>
  );
}
