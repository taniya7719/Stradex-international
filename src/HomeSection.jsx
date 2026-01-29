import Link from "next/link";
export default function HomeSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl  ">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="text-center lg:text-left">
            <h1 className="
              max-w-3xl mx-auto lg:mx-0
              font-serif text-[#021C3C]
              text-[32px] leading-[40px]
              sm:text-[40px] sm:leading-[48px]
              lg:text-[56px] lg:leading-[64px]
            ">
              Empowering Financial Futures,
              One Seamless Journey at a
              Time
            </h1>

            <p className="
              mt-6 max-w-2xl mx-auto lg:mx-0
              text-[16px] leading-[26px]
              sm:text-[18px] sm:leading-[30px]
              text-[#021C3C]/80
            ">
              Stradex International Private Limited powers innovative fintech
              solutions that connect millions of Indians to seamless financial
              opportunities through digital platforms like{" "}
              <strong>Finsbee</strong> and{" "}
              <strong>PartnerKaro</strong>.
            </p>
    
           <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center lg:justify-start">

  {/* FINSBEE */}
  <a
    href="https://finsbee.com"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center rounded-md bg-[#FF8A5B] px-8 py-4 text-white text-sm font-medium transition hover:bg-[#ff7640]"
  >
    Explore Finsbee →
  </a>

  {/* PARTNERKARO */}
  <a
    href="https://partner.finsbee.com/"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center rounded-md border border-[#021C3C] px-8 py-4 text-sm font-medium text-[#021C3C] transition hover:bg-[#021C3C] hover:text-white"
  >
    Join PartnerKaro
  </a>

</div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center lg:justify-end">
            <img
              src="/Sandy_Tech-10_Single-05.jpg"
              alt="Financial Growth"
              className="
                w-full max-w-xs sm:max-w-sm md:max-w-md
                rounded-2xl object-cover
              "
            />
          </div>

        </div>
      </div>
    </section>
  );
}
