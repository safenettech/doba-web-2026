import Image from "next/image";
import React from "react";

const HeroSection = () => {
  return (
    // Section 1: Hero hero section with product focus and search input
  <section  >
      <div className="relative flex items-center overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(255,155,0,0.24),transparent_40%),linear-gradient(180deg,#ff7a18_0%,#f06c00_100%)]">
      <div className="absolute inset-x-0 top-0 h-32 bg-white/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="max-w-2xl text-white">
            <p className="inline-flex rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.22em] text-white/90">
              Fresh batter, authentic taste
            </p>
            <h1 className="mt-6 text-5xl font-primary font-semibold tracking-tight sm:text-6xl">
              Fresh organic dosa & idly batter made with care.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-8 text-white/90">
              Smooth, naturally fermented batter for every meal. Clean ingredients, soft texture, and a modern feel for your homepage.
            </p>
            {/* <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <label className="sr-only" htmlFor="home-search">
                Find here
              </label>
              <input
                id="home-search"
                type="search"
                placeholder="Find here..."
                className="h-12 min-w-0 flex-1 rounded-full border border-white/20 bg-white/95 px-4 text-sm text-slate-900 shadow-sm outline-none transition focus:border-white focus:ring-2 focus:ring-white/40"
              />
              <button className="inline-flex h-12 items-center justify-center rounded-full bg-slate-950 px-6 text-sm font-medium text-white transition hover:bg-slate-900">
                Search
              </button>
            </div> */}
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative  ">
                <Image 
                alt="log"
                src={'/img/home/dosa-img-03.png'}
                width={500}
                height={500}
                className="w-full h-full object-contain"
                />
            </div>
            {/* <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:p-8">
              <div className="absolute inset-x-0 top-0 h-24 rounded-b-[2rem] bg-white/10" />
              <div className="relative flex flex-col gap-4">
                <div className="rounded-3xl bg-white/90 p-5 text-slate-950">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-orange-500 text-lg font-semibold text-white">
                      D
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Dosa batter</p>
                      <p className="text-xs text-slate-600">Ready to cook in minutes</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-600">
                    Smooth batter with organic rice, black gram, and a touch of fermented goodness.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/15 bg-white/15 p-4 text-white shadow-sm backdrop-blur">
                    <p className="text-2xl font-semibold">100%</p>
                    <p className="mt-2 text-sm text-white/80">Natural ingredients</p>
                  </div>
                  <div className="rounded-3xl border border-white/15 bg-white/15 p-4 text-white shadow-sm backdrop-blur">
                    <p className="text-2xl font-semibold">Zero</p>
                    <p className="mt-2 text-sm text-white/80">Artificial additives</p>
                  </div>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    
    </div>

    {/*  */}
      <Image 
      alt="wave"
      src={'/img/wave02.svg'}
      width={100}
      height={80}
      className="w-full"
      />
  </section>
  );
};

export default HeroSection;
