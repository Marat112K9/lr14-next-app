"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

const options = [
  { value: "", label: "All" },
  { value: "2", label: "2+ guests" },
  { value: "4", label: "4+ guests" },
  { value: "6", label: "6+ guests" },
];

export default function CabinFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const current = searchParams.get("capacity") ?? "";

  function setCapacity(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value) params.delete("capacity");
    else params.set("capacity", value);

    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  return (
    <div className="flex gap-2 flex-wrap">
      {options.map((o) => {
        const active = current === o.value;
        return (
          <button
            key={o.value}
            onClick={() => setCapacity(o.value)}
            className={`px-4 py-2 rounded-lg border transition ${
              active
                ? "bg-accent-500 text-primary-950 border-accent-500"
                : "border-primary-800 text-primary-100 hover:border-primary-700"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
