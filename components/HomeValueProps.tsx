"use client";

import { useEffect, useState } from "react";
import { Rocket, Layers, CircleDollarSign, Clock } from "lucide-react";
import { valueProps } from "@/lib/data";
import { getStoredValueProps } from "@/lib/dashboard-store";

const icons = [Rocket, Layers, CircleDollarSign, Clock];

export default function HomeValueProps() {
  const [items, setItems] = useState(valueProps);

  useEffect(() => {
    const update = () => setItems(getStoredValueProps());
    update();
    window.addEventListener("setles_db_update", update);
    return () => window.removeEventListener("setles_db_update", update);
  }, []);

  return (
    <section aria-labelledby="home-studio-approach" className="container-site py-24">
      <h2 id="home-studio-approach" className="sr-only">How we work with brands</h2>
      <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:auto-rows-fr lg:grid-cols-4">
        {items.map((item, index) => {
          const Icon = icons[index % icons.length];
          return (
            <div
              key={item.title}
              className="card flex h-[190px] min-h-0 flex-col overflow-hidden p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10 sm:p-3 lg:p-3"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
                <Icon size={19} strokeWidth={1.9} />
              </span>
              <h3 className="mt-2 text-sm font-semibold leading-tight">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-snug text-ink-soft">
                {item.text}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
