import Image from "next/image";

export default function AboutUs() {
  return (
    <section className="relative ">
      <div className="relative mx-auto max-w-7xl  ">

        {/* MOBILE & TABLET IMAGE */}
        <div className="relative mb-10 h-[260px] w-full lg:hidden">
          <Image
            src="/about.webp"
            alt="Stradex About"
            fill
            className="object-cover rounded-xl"
          />
        </div>

        {/* Beige background (RIGHT SIDE ONLY ON DESKTOP) */}
        <div className="
          ml-auto w-full bg-[#f6f2ec]
          px-6 py-12
          sm:px-8 sm:py-14
          md:w-2/3 md:px-10 md:py-16
          lg:py-20
        ">
          <div className="ml-auto max-w-xl">

            {/* Label */}
            <div className="flex items-center gap-4">
              <div className="flex items-center">
                <span className="h-[2px] w-10 bg-[#FF8A5B]" />
                <span className="h-[2px] w-6 bg-[#021C3C]" />
              </div>
              <span className="text-[12px] sm:text-[14px] font-medium tracking-[0.3em] text-[#021C3C] uppercase">
                About Us
              </span>
            </div>

            {/* Heading */}
            <h2 className="
              mt-6 font-serif text-[#021C3C]
              text-[32px] leading-[40px]
              sm:text-[40px] sm:leading-[48px]
              lg:text-[48px] lg:leading-[56px]
            ">
              Stradex International Private Limited
            </h2>

            {/* Content */}
            <p className="
              mt-6 text-[#021C3C]/80
              text-[16px] leading-[28px]
              lg:text-[18px] lg:leading-[32px]
            ">
              Stradex International Private Limited is a fintech-focused
              organization enabling digital access to loans, insurance,
              investments, and doorstep financial advisory across India through
              its platforms <strong>Finsbee</strong> and{" "}
              <strong>PartnerKaro</strong>.
            </p>

            <h3 className="
              mt-6 font-serif text-[#021C3C]
              text-[20px] sm:text-[24px] lg:text-[28px]
            ">
              Business Model Clarification:
            </h3>

            <p className="
              mt-4 text-[#021C3C]/80
              text-[16px] leading-[28px]
              lg:text-[18px] lg:leading-[32px]
            ">
              We operate in collaboration with RBI-registered financial partners
              to ensure secure and compliant financial journeys.
            </p>

          </div>
        </div>

        {/* DESKTOP FLOATING IMAGE (UNCHANGED) */}
        <div className="
          absolute left-0 top-1/2 -translate-y-1/2
          h-[420px] w-[450px]
          hidden lg:block
        ">
          <Image
            src="/about.webp"
            alt="Stradex About"
            fill
            className="object-cover"
          />
        </div>

      </div>
    </section>
  );
}
