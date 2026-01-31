import Image from "next/image";
export default function OurBusiness() {
  const finsbeeServices = [
    "Personal Loans",
    "Business Loans",
    "Home Loans",
    "Loan Against Property (LAP)",
    "Loan Against Securities (LAS)",
    "Education Loans",
    "Insurance Comparison",
  ];

  const partnerKaroFeatures = [
    "Loan & insurance lead generation",
    "Referral tracking",
    "Real-time dashboards",
    "Commission earnings on successful disbursals",
  ];

  return (
    <section className="bg-white ">
      <div className="mx-auto max-w-7xl flex flex-col items-center px-4 sm:px-6 lg:px-0">

        {/* SECTION LABEL */}
        <div className="flex items-center gap-4 mb-15 sm:mb-16 lg:mb-15">
          <div className="flex items-center">
            <span className="h-[2px] w-10 bg-[#FF8A5B]" />
            <span className="h-[2px] w-6 bg-[#021C3C]" />
          </div>
          <span className="text-[12px] sm:text-[14px] tracking-[0.3em] uppercase text-[#021C3C] ">
            Our Business
          </span>
        </div>

        {/* DESCRIPTION */}
        <p className="
          max-w-4xl text-center
          text-[15px] leading-[26px]
          sm:text-[16px] sm:leading-[28px]
          lg:text-[18px] lg:leading-[32px]
          text-[#021C3C]/80
        ">
          At the heart of Stradex International’s success lies the synergy between
          our fintech platforms. Finsbee and PartnerKaro deliver loans, insurance,
          investments, and doorstep financial advisory across India.
        </p>
      </div>

      {/* ----------- FINSBEE ----------- */}
      <div className="mx-auto max-w-7xl flex flex-col  px-4 sm:px-6 lg:px-0">

        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-24  py-12">

          {/* LEFT CONTENT */}
          <div className="lg:w-4/5 w-full">
            <span className="block mb-4 text-[12px] sm:text-[14px] tracking-[0.3em] uppercase text-[#021C3C]">
              Finsbee App (User Platform)
            </span>

            <p className="
              font-serif text-[#021C3C]
              text-[24px] leading-[32px]
              sm:text-[28px] sm:leading-[36px]
              lg:text-[32px] lg:leading-[40px]
            ">
              Finsbee is a user-facing digital app enabling customers to apply for
              and compare financial products through a 100% paperless journey.
            </p>
            <div className="mt-6">
    <Image
      src="/finsbee.png"
      alt="Finsbee App Logo"
      width={140}
      height={40}
      className="opacity-90 bg-[#592eff] p-3"
    />
  </div>
          </div>

          {/* SERVICES GRID */}
          <div className="
            lg:w-4/5 w-full
            grid grid-cols-1 sm:grid-cols-2
            gap-x-8 gap-y-4
            bg-[#F6F2EC]
            p-6 sm:p-8 lg:p-12
          ">
            {finsbeeServices.map((service, index) => (
              <div key={index} className="flex flex-col">
                <span className="text-[14px] text-[#021C3C]/50">
                  {index + 1 < 10 ? `0${index + 1}` : index + 1}
                </span>
                <h4 className="text-[15px] sm:text-[16px] font-medium text-[#021C3C]">
                  {service}
                </h4>
              </div>
            ))}
          </div>
        </div>

        {/* ----------- PARTNERKARO ----------- */}
        <div className="flex flex-col lg:flex-row items-start gap-12 ">

          {/* FEATURES */}
          <div className="
            lg:w-4/5 w-full
            grid grid-cols-1 sm:grid-cols-2
            gap-x-12 gap-y-6
            bg-[#F5F6F6]
            p-6 sm:p-8 lg:p-12
          ">
            {partnerKaroFeatures.map((service, index) => (
              <div key={index} className="flex flex-col">
                <span className="text-[14px] text-[#021C3C]/50">
                  {index + 1 < 10 ? `0${index + 1}` : index + 1}
                </span>
                <h4 className="text-[15px] sm:text-[16px] leading-[26px] font-medium text-[#021C3C]">
                  {service}
                </h4>
              </div>
            ))}
          </div>

          {/* CONTENT */}
          <div className="lg:w-4/5 w-full">
            <span className="block mb-4 text-[12px] sm:text-[14px] tracking-[0.3em] uppercase text-[#021C3C]">
              PartnerKaro App (Partner Platform)
            </span>

            <p className="
              font-serif text-[#021C3C]
              text-[24px] leading-[25px]
              sm:text-[28px] sm:leading-[36px]
              lg:text-[32px] lg:leading-[40px]
            ">
              PartnerKaro is a partner-focused platform for agents, freelancers,
              and channel partners.
            </p>
             <Image
      src="/crop-partner.jpg"
      alt="Partner karo Logo"
      width={130}
      height={120}
      className="opacity-90 p-4"
    />
  </div>
         
        </div>
      </div>
    </section>
  );
}
