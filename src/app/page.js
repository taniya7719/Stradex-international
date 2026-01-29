import AboutUs from "@/AboutUs";
import Complaince from "@/Complaince";
import ContactUs from "@/ContactUs";
import Footer from "@/Footer";
import HomeSection from "@/HomeSection";
import Navbar from "@/Navbar";
import OurBusiness from "@/OurBusiness";
import TermsConditions from "@/Terms&Conditions";

import Vision from "@/Vision";
import Image from "next/image";

export default function Home() {
  return (
    <>

      <div className=" px-4  sm:px-6  lg:px-18 ">
       <section className="py-8 sm:py-10 lg:py-10">
           <Navbar />
       </section>
       
        <section id="HomeSection">
          <HomeSection />
        </section>
        <section id="AboutUs" className="py-14 sm:py-12 lg:py-15">
          <AboutUs />
        </section>
         <section >
            <Vision />
         </section>
      
        <section className="py-14 sm:py-12 lg:py-15">
          <OurBusiness />
        </section>
        <section id="Complaince">
          <Complaince />
        </section>
        <section id="ContactUs" className="py-14 sm:py-12 lg:py-15">
          <ContactUs />
        </section>


      </div>

      <Footer />

    </>

  );
}
