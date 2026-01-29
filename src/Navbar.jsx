"use client";

import { useState } from "react";

const navItems = [
  { name: "Home", id: "HomeSection" },
  { name: "About Us", id: "AboutUs" },
  { name: "Our Businesses", id: "OurBusiness" },
  { name: "Contact Us", id: "ContactUs" },
];

export default function Navbar() {
  const [active, setActive] = useState("HomeSection");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleClick = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setActive(id);
      setMenuOpen(false); // close mobile menu
    }
  };

  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">

        {/* Logo */}
        <div className="text-xl font-bold text-[#021C3C]">
          Stradex <span className="font-normal">Pvt Limited</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:block">
          <ul className="flex gap-10 text-[18px] text-[#021C3C]">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleClick(item.id)}
                  className={`transition ${
                    active === item.id ? "text-black" : "hover:text-orange-500"
                  }`}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-2xl text-[#021C3C]"
          onClick={() => setMenuOpen(true)}
        >
          ☰
        </button>
      </div>

      {/* Mobile & Tablet Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-white flex flex-col px-6 py-6 lg:hidden">
          {/* Exit Button */}
          <button
            className="self-end text-2xl mb-4 text-[#021C3C]"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button>

          {/* Menu Items */}
          <ul className="flex flex-col gap-6 text-[18px]">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleClick(item.id)}
                  className={`w-full text-left ${
                    active === item.id ? "font-semibold text-black" : "hover:text-orange-500"
                  }`}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
