import { CheckCircle2, Leaf, ShieldCheck } from "lucide-react";
import React from "react";

const WelcomeSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-orange-50/40 via-white to-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Left */}
          <div>
            <span className="inline-flex items-center rounded-full border border-orange-200 bg-orange-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-orange-700">
              Welcome to DoBa
            </span>

            <h2 className="mt-6 max-w-3xl text-4xl font-bold leading-tight text-slate-900 md:text-5xl lg:text-6xl">
              Freshly Crafted
              <span className="block text-primary">
                Idly & Dosa Batter
              </span>
              Every Single Day.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              At <span className="font-semibold text-slate-900">DoBa</span>,
              we prepare authentic South Indian batter using carefully selected
              rice and premium urad dal. Naturally fermented, free from harmful
              preservatives, and packed with freshness to bring soft idlis and
              crispy dosas to every home.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-orange-100 p-3 text-primary">
                  <Leaf className="size-5" />
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900">
                    Natural Ingredients
                  </h4>

                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Premium rice and urad dal sourced with care.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-orange-100 p-3 text-primary">
                  <ShieldCheck className="size-5" />
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900">
                    Hygienic Production
                  </h4>

                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Prepared in clean, quality-controlled facilities.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-orange-100 p-3 text-primary">
                  <CheckCircle2 className="size-5" />
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900">
                    Fresh Every Day
                  </h4>

                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Daily production for maximum freshness and taste.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="grid gap-5">
            <div className="rounded-3xl border border-orange-100 bg-white p-8 shadow-lg shadow-orange-100/30">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
                Our Promise
              </p>

              <h3 className="mt-4 text-2xl font-bold text-slate-900">
                Authentic Taste,
                <br />
                Homemade Quality
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                We believe good food begins with good ingredients. Every pack
                of DoBa batter is naturally fermented to deliver the perfect
                texture, aroma, and traditional South Indian flavor.
              </p>
            </div>

            <div className="rounded-3xl bg-primary p-8 text-white shadow-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-100">
                Why Families Choose Us
              </p>

              <ul className="mt-6 space-y-4">
                {[
                  "No artificial preservatives",
                  "Soft idlis & crispy dosas every time",
                  "Freshly packed daily",
                  "Trusted quality & consistent taste",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="size-5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;