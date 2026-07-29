import Image from "next/image";
import React from "react";

type Props = {};

const UserFooterMain = (props: Props) => {
  return (
    <footer className="border-t border-slate-200/80 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:px-8 lg:px-10 lg:grid-cols-[1.4fr_0.6fr]">
        <div>
          {/* <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-400">DoBa</p>
           */}
          <div className="relative w-14 rounded-full overflow-hidden h-14">
            {/* <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">DoBa</p>
                     <p className="text-xs text-slate-500">Idly & dosa batter</p> */}
            <Image
              src="/img/doba_logo.png"
              alt="Doba Logo"
              fill
              sizes="100px"
              className="object-contain"
              priority
            />
          </div>
          <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400">
            Pure batter designed for modern kitchens. Organic ingredients,
            natural fermentation, and a calm visual rhythm.
          </p>
        </div>
        <div className="grid gap-3 text-sm">
          <a href="#home" className="transition hover:text-white">
            Home
          </a>
          <a href="#why" className="transition hover:text-white">
            Why DoBa
          </a>
          <a href="#how" className="transition hover:text-white">
            How To Use
          </a>
        </div>
      </div>
      <div className="border-t border-slate-800/60 px-6 py-4 text-xs text-slate-500 sm:px-8 lg:px-10">
        © 2026 dobafoods. All rights reserved.
      </div>
    </footer>
  );
};

export default UserFooterMain;
