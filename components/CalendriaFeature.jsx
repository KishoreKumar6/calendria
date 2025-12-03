import section3side from "../public/assets/section3side.png";
import icon1 from "../public/assets/icon1.png";
import icon2 from "../public/asset2/feature2.png";
import icon3 from "../public/asset2/feature3.png";
import icon4 from "../public/asset2/feature4.png";
import satoshi from "@/public/fonts/Satoshi";
import Image from "next/image";
import { calenderContent } from "@/content/home/home";

const Section2 = () => {
  const calender = [
    {
      title: "Calender View",
      desc: "Many desktop publishing packages and web page editors use for them.",
      icon: icon1,
    },
    {
      title: "Visually Organized",
      desc: "Many desktop publishing packages and web page editors use for them.",
      icon: icon2,
    },
    {
      title: "Board Notifications",
      desc: "Many desktop publishing packages and web page editors use for them.",
      icon: icon3,
    },
    {
      title: "Templates",
      desc: "Many desktop publishing packages and web page editors use for them.",
      icon: icon2,
    },
    {
      title: "Automations",
      desc: "Many desktop publishing packages and web page editors use for them.",
      icon: icon4,
    },
    {
      title: "Imports / Exports",
      desc: "Many desktop publishing packages and web page editors use for them.",
      icon: icon3,
    },
  ];

  return (
    <section className="mt-30  px-3  relative">
      <div className="">
        <Image
          src={section3side}
          className="absolute -top-40 w-200 right-0 z-1"
          alt="image"
        />
      </div>
      <div className="bg-linear-to-b from-white via-gray-100 to-white ">
        <h2 className="text-3xl lg:text-5xl font-bold max-w-7xl text-center mx-auto">
          Calendria <span className="bg-orange-100">Features</span> Fit Every{" "}
          <br></br>
          Aspect Of Your Life
        </h2>
        <div className="grid grid-cols-1 rounded-2xl sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-7xl mx-auto mt-12 px-3 lg:px-0">
          {calenderContent.map((item, i) => (
            <div
              key={i}
              className="border border-gray-100  flex gap-5 px-8 py-7 rounded-4xl z-40 bg-white"
            >
              <div>
                <Image src={item.icon} className="lg:w-30 w-30" alt="image" />
              </div>
              <div>
                <div className="text-2xl lg:text-[22px] font-bold">
                  <h3>{item.title}</h3>
                </div>
                <div
                  className={`lg:text-md text-md mt-3 lg:text-gray-700 ${satoshi.className}`}
                >
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Section2;
