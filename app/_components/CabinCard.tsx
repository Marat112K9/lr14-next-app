import Image from "next/image";
import Link from "next/link";
import type { Cabin } from "../_lib/data-service";

export default function CabinCard({ cabin }: { cabin: Cabin }) {
  const finalPrice = cabin.regularPrice - cabin.discount;

  return (
    <div className="rounded-2xl overflow-hidden border border-primary-800 bg-primary-900/30">
      <div className="relative h-52">
        <Image
          src={cabin.image}
          alt={cabin.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      <div className="p-5 space-y-2">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl text-primary-50 font-semibold">{cabin.name}</h3>
          <span className="text-primary-200 whitespace-nowrap">
            Up to {cabin.maxCapacity}
          </span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-accent-500 font-semibold text-lg">${finalPrice}</span>
          {cabin.discount > 0 && (
            <span className="text-primary-400 line-through">${cabin.regularPrice}</span>
          )}
          <span className="text-primary-300">/ night</span>
        </div>

        <Link
          href={`/cabins/${cabin.id}`}
          className="inline-block mt-2 text-primary-950 bg-accent-500 hover:bg-accent-600 transition rounded-lg px-4 py-2 font-semibold"
        >
          Details
        </Link>
      </div>
    </div>
  );
}
