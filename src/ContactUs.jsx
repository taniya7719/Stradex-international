export default function ContactUs() {
  const contactItems = [
    {
      title: "Address:",
      desc: "L-42, Lajpat Nagar II, New Delhi, Delhi 110024",
    },
    {
      title: "Email:",
      desc: "customercare@finsbee.com",
    },
    {
      title: "Phone",
      desc: "+91 9220468743",
    },
    {
      title: "Website",
      desc: "finsbee.com",
    },
  ];

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">

          {/* LEFT CONTENT */}
          <div className="w-full lg:w-[40%]">
            <div className="flex items-center mb-3">
              <div className="flex items-center">
                <span className="h-[2px] w-10 bg-[#FF8A5B]" />
                <span className="h-[2px] w-6 bg-[#021C3C]" />
              </div>
              <span className="ml-3 text-[12px] sm:text-[14px] tracking-[0.3em] uppercase text-[#021C3C]">
                Contact Us
              </span>
            </div>

            <h2 className="font-serif text-[32px] sm:text-[40px] lg:text-[48px] leading-tight text-[#021C3C]">
              Contact Us
            </h2>
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full lg:w-[60%] border border-[#E5E7EB] p-6 sm:p-8 lg:p-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 lg:gap-x-16 gap-y-10 lg:gap-y-14">
              {contactItems.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-[14px] sm:text-[16px] text-[#021C3C]/60">
                      {index + 1 < 10 ? `0${index + 1}` : index + 1}
                    </span>
                    <div className="flex items-center">
                      <span className="h-[2px] w-8 bg-[#FF8A5B]" />
                      <span className="h-[2px] w-4 bg-[#021C3C]" />
                    </div>
                  </div>

                  <h4 className="font-serif text-[20px] sm:text-[22px] text-[#021C3C] mb-2 sm:mb-3">
                    {item.title}
                  </h4>

                  <p className="text-[15px] sm:text-[16px] leading-[26px] sm:leading-[28px] text-[#021C3C]/65">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
