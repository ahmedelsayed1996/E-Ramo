import Image from "next/image";
import Banner from "./_components/Banner";
import WhoWeAre from "./_components/WhoWeAre";
import Services from "./_components/Services";
import Contact from "./_components/Contact";
import HowWeWork from "./_components/HowWeWork";
import News from "./_components/News";

export default function Home() {
  return (
    <div className="">
      <section className=" my-auto flex flex-col justify-center items-center">
        {/* banner */}
        <Banner />
        <WhoWeAre />
        <Services />
        <Contact />
        <HowWeWork />
        <News />
      </section>
    </div>
  );
}
