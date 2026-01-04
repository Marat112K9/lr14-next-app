import CabinCard from "../_components/CabinCard";
import CabinFilter from "../_components/CabinFilter";
import { getCabins } from "../_lib/data-service";

export const metadata = { title: "Cabins" };

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ capacity?: string }>;
}) {
  const { capacity } = await searchParams;
  const cap = capacity ? Number(capacity) : null;

  const cabins = await getCabins();
  const filtered = cap ? cabins.filter((c) => c.maxCapacity >= cap) : cabins;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3">
        <h1 className="text-4xl text-primary-50 font-semibold">Cabins</h1>
        <p className="text-primary-200">
          Filter cabins by maximum guests.
        </p>
        <CabinFilter />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c) => (
          <CabinCard key={c.id} cabin={c} />
        ))}
      </div>
    </div>
  );
}
