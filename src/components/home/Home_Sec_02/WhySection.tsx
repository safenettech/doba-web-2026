import React from "react";

const features = [
  {
    title: "Naturally fermented",
    description: "We keep the batter soft, flavorful, and perfectly balanced with a clean fermentation process.",
  },
  {
    title: "Modern production",
    description: "Every batch is made under quality checks so your kitchen gets consistent texture and taste.",
  },
  {
    title: "Pure ingredients",
    description: "Zero chemicals, zero preservatives, just rice, lentils, and a small pinch of tradition.",
  },
];

const WhySection = () => {
  return (
    // Section 2: Why DoBa feature cards
    <section className="" id="why">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">
            Why DoBa
          </p>
          <h2 className="mt-4 text-3xl font-semibold font-primary tracking-tight text-slate-950 sm:text-4xl">
            Built for quality, ready for every kitchen.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-8 text-slate-600">
            Clear stories, gentle spacing, and a refined visual tone that makes the product feel premium without being overdone.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="rounded-[1.75rem] border border-slate-200/80  p-6 transition hover:-translate-y-1 hover:shadow-md">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-600">
                {feature.title}
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-700">{feature.description}</p>
            </article>
          ))}
        </div>
    </section>
  );
};

export default WhySection;
