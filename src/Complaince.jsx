export default function Complaince() {
  return (
    <section className="border border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 py-12 sm:py-16 lg:py-20">

        {/* Heading */}
        <h2 className="font-serif text-[28px] sm:text-[34px] lg:text-[42px] leading-tight text-[#021C3C] mb-12 sm:mb-16">
          Compliance & Trust
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">

          {/* Card 1 */}
          <div>
            <div className="relative mb-6 h-16 w-16">
              <div className="absolute inset-0 rounded-full bg-[#FFE3D7]" />
              <div className="absolute inset-2 border-2 border-[#021C3C] rounded-full" />
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#021C3C]" />
            </div>

            <h4 className="font-serif text-[22px] sm:text-[26px] text-[#021C3C] mb-3">
              Regulated Operations
            </h4>
            <p className="text-[15px] sm:text-[17px] leading-[28px] sm:leading-[30px] text-[#021C3C]/70">
              Operations conducted through RBI-registered lending & insurance partners.
            </p>
          </div>

          {/* Card 2 */}
          <div>
            <div className="relative mb-6 h-16 w-16">
              <div className="absolute right-0 top-0 h-14 w-14 bg-[#E6F2FF]" />
              <div className="absolute inset-0 border-2 border-[#021C3C]" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-[#021C3C]" />
            </div>

            <h4 className="font-serif text-[22px] sm:text-[26px] text-[#021C3C] mb-3">
              Secure & Digital
            </h4>
            <p className="text-[15px] sm:text-[17px] leading-[28px] sm:leading-[30px] text-[#021C3C]/70">
              Secure, digital, and paperless processes designed for user trust.
            </p>
          </div>

          {/* Card 3 */}
          <div>
            <div className="relative mb-6 h-16 w-16">
              <div className="absolute inset-0 w-0 h-0 border-l-[32px] border-r-[32px] border-b-[56px] border-l-transparent border-r-transparent border-b-[#FFF2CC]" />
              <div className="absolute inset-0 border-2 border-[#021C3C] rotate-180" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-[#021C3C]" />
            </div>

            <h4 className="font-serif text-[22px] sm:text-[26px] text-[#021C3C] mb-3">
              Corporate Identity
            </h4>
            <p className="text-[15px] sm:text-[17px] leading-[28px] sm:leading-[30px] text-[#021C3C]/70">
              CIN: U64990DL2023PTC417407
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
