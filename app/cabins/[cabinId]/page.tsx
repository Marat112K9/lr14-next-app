import Image from "next/image";
import Link from "next/link";
import { getCabin } from "../../_lib/data-service";

export const metadata = { title: "Cabin details" };

export default async function Page({
  params,
}: {
  params: Promise<{ cabinId: string }>;
}) {
  const { cabinId } = await params;
  const cabin = await getCabin(cabinId);

  if (!cabin) {
    return (
      <div className="space-y-3">
        <h1 className="text-3xl text-primary-50 font-semibold">Cabin not found</h1>
        <Link className="text-accent-500 underline" href="/cabins">
          Back to cabins
        </Link>
      </div>
    );
  }

  const finalPrice = cabin.regularPrice - cabin.discount;

  return (
    <div className="grid gap-8 md:grid-cols-2 items-start">
      <div className="relative h-80 md:h-[520px] rounded-2xl overflow-hidden border border-primary-800">
        <Image src={cabin.image} alt={cabin.name} fill className="object-cover" />
      </div>

      <div className="space-y-4">
        <Link className="text-accent-500 underline" href="/cabins">
          ← Back
        </Link>

        <h1 className="text-4xl text-primary-50 font-semibold">{cabin.name}</h1>
        <p className="text-primary-200">{cabin.description}</p>

        <p className="text-primary-200">Max guests: {cabin.maxCapacity}</p>

        <div className="text-xl">
          <span className="text-accent-500 font-semibold">${finalPrice}</span>
          <span className="text-primary-300"> / night</span>
          {cabin.discount > 0 && (
            <span className="text-primary-400 line-through ml-3">
              ${cabin.regularPrice}
            </span>
          )}
        </div>

        <p className="text-primary-200">
          Booking is paid on arrival (status: unconfirmed).
        </p>
      </div>
    </div>
  );
}
