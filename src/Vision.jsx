export default function Vision() {
  return (
    <section
      className="
        bg-white
      
      "
    >
      <div className="mx-auto max-w-7xl `">

        {/* Section Label */}
        <div className="flex items-center gap-4 mb-15 sm:mb-16 lg:mb-15">
          <div className="flex items-center">
            <span className="h-[2px] w-10 bg-[#FF8A5B]" />
            <span className="h-[2px] w-6 bg-[#021C3C]" />
          </div>
          <span className="text-[12px] sm:text-[14px] font-medium tracking-[0.3em] uppercase text-[#021C3C]">
            Our Vision & Mission
          </span>
        </div>

        {/* VISION ROW */}
        <div className="flex gap-6 sm:gap-8 md:gap-10 mb-10">

          {/* Left 30% */}
          <div className="w-[30%]">
            <h2
              className="
                font-serif text-[#021C3C]
                text-[26px] sm:text-[32px] lg:text-[40px]
              "
            >
              Our Vision
            </h2>
          </div>

          {/* Right 70% */}
          <div
            className="
              w-[70%] text-[#021C3C]/80
              text-[15px] leading-[26px]
              sm:text-[16px] sm:leading-[28px]
              lg:text-[18px] lg:leading-[32px]
            "
          >
            <p>
              Stradex International envisions a future where digital fintech
              drives financial inclusion, empowering every Indian with instant
              access to loans, insurance, investments, doorstep advisory, and
              growth opportunities from trusted RBI-registered partners.
            </p>
          </div>
        </div>

        {/* MISSION ROW */}
        <div className="flex gap-6 sm:gap-8 md:gap-10">

          {/* Left 30% */}
          <div className="w-[30%]">
            <h2
              className="
                font-serif text-[#021C3C]
                text-[26px] sm:text-[32px] lg:text-[40px]
              "
            >
              Our Mission
            </h2>
          </div>

          {/* Right 70% */}
          <div
            className="
              w-[70%] text-[#021C3C]/80
              text-[15px] leading-[26px]
              sm:text-[16px] sm:leading-[28px]
              lg:text-[18px] lg:leading-[32px]
            "
          >
            <p>
              To innovate, facilitate, and empower by building platforms that
              redefine borrowing, insurance coverage, and investments, while
              enabling personalized doorstep financial advisory, partner
              growth, and secure, paperless financial journeys for lasting
              prosperity.
            </p>
          </div>
        </div>

      </div>

      {/* Divider */}
      <div
        id="OurBusiness"
        className="mt-12 sm:mt-16 border-t border-[#E5E7EB]"
      />
    </section>
  );
}
