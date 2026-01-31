"use client";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-[#f7f5f2] text-[#021C3C]">

      {/* TOP FOOTER */}
      <div className="
        max-w-7xl mx-auto
        px-4 sm:px-6 lg:px-12 xl:px-20
        py-12 sm:py-16 lg:py-20
        grid grid-cols-1 md:grid-cols-4
        gap-10 md:gap-12
      ">

        {/* BRAND */}
        <div className="md:col-span-2">
            <Link href="/">
  <Image
    src="/STRADEX.png"
    alt="Stradex Pvt Limited"
    width={160}
    height={40}
    className="cursor-pointer"
    priority
  />
</Link>

          <ul className="space-y-3 text-[15px] sm:text-[16px] text-[#021C3C]/80 py-4">
            <li>
              <button
                onClick={() => scrollToSection("Complaince")}
                className="hover:text-[#021C3C] transition cursor-pointer"
              >
                Compliance & Trust
              </button>
            </li>

            <li>
              <button
                onClick={() => window.open("/TermsConditions", "_blank")}
                className="hover:text-[#021C3C] transition cursor-pointer"
              >
                Terms & conditions
              </button>
            </li>

            <li>
              <button
                onClick={() => window.open("/privacy", "_blank")}
                className="hover:text-[#021C3C] transition cursor-pointer"
              >
                Privacy Policy
              </button>
            </li>
          </ul>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="font-serif text-[18px] sm:text-[20px] mb-4 sm:mb-6 ">
            Quick Links
          </h4>

          <ul className="space-y-3 text-[15px] sm:text-[16px] text-[#021C3C]/80">
            <li>
              <button
                onClick={() => scrollToSection("OurBusiness")}
                className="hover:text-[#021C3C] transition cursor-pointer"
              >
                Our Business
              </button>
            </li>

            <li>
              <button
                onClick={() => scrollToSection("AboutUs")}
                className="text-[#021C3C]  hover hover:[#FF7640] transition cursor-pointer"
              >
                About Us
              </button>
            </li>

            <li>
              <button
                onClick={() => scrollToSection("ContactUs")}
                className="hover:text-[#021C3C] transition cursor-pointer"
              >
                Contact Us
              </button>
            </li>
          </ul>
        </div>

        {/* PLATFORM LINKS */}
        <div>
          <h4 className="font-serif text-[18px] sm:text-[20px] mb-4 sm:mb-6">
            Platform Links
          </h4>

          <ul className="space-y-3 text-[15px] sm:text-[16px] text-[#021C3C]/80">
  <li>
    <a href="https://finsbee.com" className="hover:text-[#021C3C]">
      Finsbee
    </a>
  </li>

  <li>
    <a href="https://partner.finsbee.com" className="hover:text-[#021C3C]">
      PartnerKaro
    </a>
  </li>
</ul>

        </div>

      </div>

      {/* DIVIDER */}
      <div className="border-t border-[#021C3C]/10" />

      {/* BOTTOM BAR */}
      <div className="
        max-w-7xl mx-auto
        px-4 sm:px-6 lg:px-12 xl:px-20
        py-4 sm:py-6
        flex flex-col sm:flex-row
        justify-between items-center
        text-[13px] sm:text-[14px]
        text-[#021C3C]/70
      ">
        <span className="text-center sm:text-left">
          © Stradex International Private Limited. All rights reserved.
        </span>
      </div>

    </footer>
  );
}
