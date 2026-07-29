import ContactModal from "@/components/contact/ContactFormModal";
import Image from "next/image";
import React from "react";

type Props = {};

const UserMainHeder = (props: Props) => {
  return (
    <header id="home"  className="border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-10">
        <div className="relative w-14 h-14">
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
        <nav className="hidden items-center gap-8 text-sm text-slate-700 md:flex">
          <a href="#home" className="transition hover:text-slate-950">
            Home
          </a>
          <a href="#why" className="transition hover:text-slate-950">
            Why DoBa
          </a>
          <a href="#how" className="transition hover:text-slate-950">
            How To Use
          </a>
        </nav>
        {/* <button className="hidden rounded-full bg-slate-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 md:inline-flex">
          Contact
        </button> */}
        <ContactModal />
      </div>
    </header>
  );
};

export default UserMainHeder;
