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
    <section aria-labelledby="home-studio-approach" className="container-site py-12 md:py-16">
      <h2 id="home-studio-approach" className="sr-only">How we work with brands</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => {
          const Icon = icons[index % icons.length];
          return (
            <div key={item.title} className="card h-full p-7 transition-shadow duration-300 hover:shadow-xl hover:shadow-ink/10">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand">
                <Icon size={20} />
              </span>
              <h3 className="mt-4 font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
