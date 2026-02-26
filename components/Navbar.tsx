"use client";

import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/95 backdrop-blur-md border-b border-white/10 shadow-md h-20">
      <div className="max-w-7xl mx-auto px-6 h-full flex justify-between items-center text-white">

        {/* LOGO */}
        <div className="flex items-center">
          <Image
            src="/logo.png"
            alt="Nirmaan AI Logo"
            width={240}
            height={60}
            className="object-contain"
            priority
          />
        </div>

        {/* NAV LINKS */}
        <div className="hidden md:flex space-x-8 items-center text-sm font-medium">

  <a href="#modules" className="hover:text-[#FCA311] transition">
    Modules
  </a>

  <a href="#compliance" className="hover:text-[#FCA311] transition">
    Compliance
  </a>

  <a href="#architecture" className="hover:text-[#FCA311] transition">
    Architecture
  </a>

</div>

      </div>
    </nav>
  );
}