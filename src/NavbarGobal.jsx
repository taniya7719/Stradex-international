"use client";

import { useState } from "react";

const navItems = [
  { name: "Home", id: "HomeSection" },
  { name: "About Us", id: "AboutUs" },
  { name: "Our Businesses", id: "OurBusiness" },
  { name: "Contact Us", id: "ContactUs" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");

  const handleClick = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" }); // Smooth scroll
      setActive(id); // Set active link
    }
  };

  return (
    <header className="w-full border-b border-gray-200 bg-white">
         <div className="mx-auto flex max-w-7xl justify-between">

        {/* Logo */}
        <div className="text-xl font-bold text-[#021C3C]">
          Stradex <span className="font-normal">Pvt Limited</span>
        </div>

        {/* Navigation */}
        <nav>
          <ul className="flex gap-10 text-[18px] text-[#021C3C]">
            {navItems.map((item) => {
              const isActive = active === item.id;

              return (
                <li key={item.name} className="relative">
                  <button
                    onClick={() => handleClick(item.id)}
                    className={`transition-colors duration-200 ${
                      isActive ? "text-black " : "hover:text-orange-500"
                    }`}
                  >
                    {item.name}
                  </button>

                  {/* Active underline */}
                  {/* {isActive && (
                    <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-[#021C3C]" />
                  )} */}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
