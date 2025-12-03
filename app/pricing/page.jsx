"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Calendary from "../../public/assets/calendary.png";
import BlueYellow from "../../public/pricingAssets/blueyellow.svg";
import FreePlan from "../../public/pricingAssets/freepaln.png";
import tickPic from "../../public/pricingAssets/tickPic.png";
import proPlanPic from "../../public/pricingAssets/proplan.png";
import crown from "../../public/pricingAssets/crown.png";
import menu from "../../public/asset2/Menu.png";
import clashDisplay from "@/public/fonts/clashDisplay";
import satoshi from "@/public/fonts/Satoshi";
import TrustUsTop from "../../components/TrustUsTop";
import Sidebar from "../../components/Sidebar";
import Section4 from "../../components/DownloadCalendria";
import FreePlanPage from "../../components/FreePlanPage";
import Faq from "../../components/Faq";
import { useRouter } from "next/navigation";
import Footer from "../../components/Footer";
import ScrollableHeader from "../../components/ScrollableHeader";

const Pricing = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [toggleButton, setToggleButton] = useState("");
  const router = useRouter();

  const freePlan = [
    { icon: tickPic, title: "Create unlimited Notes" },
    { icon: tickPic, title: "Sync across one device" },
    { icon: tickPic, title: "Basic themes & Widgets" },
    { icon: tickPic, title: "Lifetime free access" },
    { icon: tickPic, title: "Multi Language" },
  ];

  const proPlan = [
    { icon: tickPic, title: "Create unlimited Notes" },
    { icon: tickPic, title: "Sync across one device" },
    { icon: tickPic, title: "Basic themes & Widgets" },
    { icon: tickPic, title: "Lifetime free access" },
    { icon: tickPic, title: "Mood analytics in Journals" },
    { icon: tickPic, title: "Priority support & custom themes" },
    { icon: tickPic, title: "Early access to new features" },
    { icon: tickPic, title: "Smart Search" },
    { icon: tickPic, title: "Collaboration" },
  ];

  return (
    <div>
      {/* {Header} */}
      <div className="sticky top-0 z-50">
        <ScrollableHeader />
      </div>

      {/* {Hero section} */}
      <section className="px-2 relative">
        <div>
          <div className="-z-1 absolute right-0  max-w-6xl">
            <Image
              src={BlueYellow}
              className="lg:w-[1000px] lg:h-200  w-50 h-100"
              alt="blueyellow"
            />
          </div>
          <div
            className="absolute top-8 z-50 px-2 py-2 hover:bg-gray-100/20 rounded-full hover:cursor-pointer right-5 lg:hidden"
            onClick={() => setModalOpen(true)}
          >
            <Image src={menu} className="text-white w-10" alt="image" />
          </div>
          {/* {Sidebar} */}
          <div>
            <Sidebar modalOpen={modalOpen} setModalOpen={setModalOpen} />
          </div>
        </div>
        <div className="flex max-w-7xl mx-auto justify-between">
          {/* {left} */}
          <div className="w-full lg:w-1/2 px-3 lg:px-0">
            <div
              className="flex gap-4 mt-11 lg:mt-5 lg:justify-start lg:hidden hover:cursor-pointer"
              onClick={() => router.push("/")}
            >
              <Image src={Calendary} className="w-10 lg:w-12" alt="image" />
              <p className="text-[24px] items-center flex text-[#3843fe] font-bold">
                Calendria
              </p>
            </div>
            <div className="lg:mt-35 mt-10">
              <h1
                className={`text-[40px] sm:text-4xl lg:w-full w-2/3 text-left lg:text-[68px] font-bold ${clashDisplay.className}`}
              >
                <span className="bg-orange-100 leading-snug">
                  {" "}
                  Simple Plans
                </span>{" "}
                <br></br>
                for Every Kind of Planner
              </h1>
              <p
                className={`lg:text-[24px] text-xl mt-5 w-9/10 leading-snug ${satoshi.className}`}
              >
                Choose a plan that fits your workflow — whether you’re just
                getting started or ready to unlock your full productivity
                potential.
              </p>

              <button className="bg-[#3843FF] mt-10 text-white w-60 hover:cursor-pointer hover:bg-blue-800 py-3 rounded-4xl font-semibold">
                Download App Now
              </button>
            </div>
          </div>

          {/* {right} */}
          <div className="hidden relative lg:block">
            {/* {Header} */}
            {/* <div
              className={`absolute z-70 shrink-0 right-0 max-w-[700] mr-7 top-5 text-white font-bold flex gap-5 lg:text-lg  `}
            >
              {navItems.map((item) =>
                item.isButton ? (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`${
                      satoshi.className
                    } text-blue-600 transition-all duration-300 text-lg bg-white py-2 rounded-full px-6  ${
                      pathname === item.path
                        ? "bg-blue-800"
                        : "hover:bg-gray-300"
                    }`}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`cursor-pointer transition-all duration-300 h-fit w-fit rounded-full px-3 py-2 ${
                      pathname === item.path
                        ? "text-white hover:text-black  hover:bg-gray-100 font-bold"
                        : "text-white hover:text-black hover:bg-gray-100 font-medium"
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              )}
            </div> */}

            <div className="mt-35">
              <Image
                src={FreePlan}
                className="w-[580px] h-[200px]"
                alt="image"
              />
            </div>
            <div className="-mt-8">
              <Image
                src={proPlanPic}
                className="w-[580px] h-[200px]"
                alt="image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* {TrustUs} */}
      <section>
        <TrustUsTop />
      </section>

      {/* {FreePlan} */}
      <div>
        <FreePlanPage />
      </div>

      {/* {compare plans} */}
      <section>
        <div className="max-w-7xl py-10 lg:mt-10 mx-auto px-3 lg:px-0">
          <h2 className="font-bold text-center text-3xl lg:text-6xl">
            <span className="bg-orange-100"> Compare</span> Plans and Features
          </h2>
          <p
            className={`lg:text-2xl text-center max-w-3xl mx-auto mt-7 leading-snug ${satoshi.className}`}
          >
            Choose the option that makes the most sense for your need
          </p>
          <div className="flex justify-center gap-5 mt-10 items-center">
            <p
              className={`${
                !toggleButton ? "text-blue-600 font-bold" : "text-base"
              }`}
            >
              Monthly
            </p>

            {/* Toggle */}
            <label className="relative items-center cursor-pointer w-fit">
              <input
                type="checkbox"
                className="sr-only peer w-fit"
                checked={toggleButton}
                onChange={(e) => setToggleButton(e.target.checked)}
              />
              <div className="w-13 h-7 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 transition-colors"></div>
              <div className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform peer-checked:translate-x-6"></div>
            </label>

            <p
              className={`${
                toggleButton ? "text-blue-600 font-bold" : "text-base w-fit"
              }`}
            >
              Yearly
            </p>
          </div>

          {/* {freePlan} */}
          {toggleButton ? (
            <div className="lg:flex max-w-5xl mx-auto justify-center gap-6 mt-10 px-5 lg:px-0">
              <div className="border relative h-180 lg:w-110 border-gray-300 rounded-2xl p-5">
                <p className="text-center text-[22px] text-blue-600 font-semibold">
                  Free Plan
                </p>
                <p className="text-center mt-3 text-[18px]">
                  Perfect for personal use
                </p>
                <label className="flex gap-3 justify-center rounded-2xl mt-5 bg-gray-100 py-5">
                  <p className="font-bold text-[40px]">$4</p>
                  <p className="text-lg mt-5">/ Forever</p>
                </label>
                <div className="px-3">
                  {freePlan.map((plan, i) => (
                    <div key={i} className="flex gap-4 mt-5">
                      <div>
                        <Image src={plan.icon} className="w-5" alt="image" />
                      </div>
                      <div>{plan.title}</div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-center">
                  <button className="bg-[#3843FF] absolute bottom-4 mt-10 text-white w-60 hover:cursor-pointer hover:bg-blue-800 py-3 rounded-4xl font-semibold">
                    Sign Up Free
                  </button>
                </div>
              </div>
              {/* {pro plan} */}
              <div className="border bg-[#F4F5FF] relative lg:w-110 border-gray-300 rounded-2xl p-5 mt-5 lg:mt-0 h-180">
                <div className="flex gap-4 justify-center items-center">
                  <div>
                    <Image src={crown} className="w-7" alt="image" />
                  </div>
                  <p className="text-center text-[22px] text-blue-600 font-semibold">
                    Pro Plan
                  </p>
                </div>
                <p className="text-center mt-3 text-[18px]">
                  For advanced productivity users
                </p>
                <label className="flex gap-3 justify-center rounded-2xl mt-5 bg-[#E3E6FF] py-5">
                  <p className="font-bold text-[40px]">$8</p>
                  <p className="text-lg mt-5">/ Month</p>
                </label>
                <div className="px-3">
                  {proPlan.map((plan, i) => (
                    <div key={i} className="flex gap-4 mt-5">
                      <div>
                        <Image src={plan.icon} className="w-5" alt="image" />
                      </div>
                      <div>{plan.title}</div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-center">
                  <button className="bg-[#3843FF] absolute bottom-4 mt-10 text-white w-60 hover:cursor-pointer hover:bg-blue-800 py-3 rounded-4xl font-semibold">
                    Upgrade To Pro
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="lg:flex max-w-5xl mx-auto justify-center gap-6 mt-10 px-5 lg:px-0">
              <div className="border relative h-180 lg:w-110 border-gray-300 rounded-2xl p-5">
                <p className="text-center text-[22px] text-blue-600 font-semibold">
                  Free Plan
                </p>
                <p className="text-center mt-3 text-[18px]">
                  Perfect for personal use
                </p>
                <label className="flex gap-3 justify-center rounded-2xl mt-5 bg-gray-100 py-5">
                  <p className="font-bold text-[40px]">$0</p>
                  <p className="text-lg mt-5">/ Forever</p>
                </label>
                <div className="px-3">
                  {freePlan.map((plan, i) => (
                    <div key={i} className="flex gap-4 mt-5">
                      <div>
                        <Image src={plan.icon} className="w-5" alt="image" />
                      </div>
                      <div>{plan.title}</div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-center">
                  <button className="bg-[#3843FF] absolute bottom-4 mt-10 text-white w-60 hover:cursor-pointer hover:bg-blue-800 py-3 rounded-4xl font-semibold">
                    Sign Up Free
                  </button>
                </div>
              </div>
              {/* {pro plan} */}
              <div className="border bg-[#F4F5FF] relative lg:w-110 border-gray-300 rounded-2xl p-5 mt-5 lg:mt-0 h-180">
                <div className="flex gap-4 justify-center items-center">
                  <div>
                    <Image src={crown} className="w-7" alt="image" />
                  </div>
                  <p className="text-center text-[22px] text-blue-600 font-semibold">
                    Pro Plan
                  </p>
                </div>
                <p className="text-center mt-3 text-[18px]">
                  For advanced productivity users
                </p>
                <label className="flex gap-3 justify-center rounded-2xl mt-5 bg-[#E3E6FF] py-5">
                  <p className="font-bold text-[40px]">$4</p>
                  <p className="text-lg mt-5">/ Month</p>
                </label>
                <div className="px-3">
                  {proPlan.map((plan, i) => (
                    <div key={i} className="flex gap-4 mt-5">
                      <div>
                        <Image src={plan.icon} className="w-5" alt="image" />
                      </div>
                      <div>{plan.title}</div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-center">
                  <button className="bg-[#3843FF] absolute bottom-4 mt-10 text-white w-60 hover:cursor-pointer hover:bg-blue-800 py-3 rounded-4xl font-semibold">
                    Upgrade To Pro
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* {imageslide} */}
      <section>
        <div>
          <Section4 />
        </div>

        {/* {faq} */}
        <div>
          <Faq />
        </div>

        {/* {footer} */}
        <div>
          <Footer />
        </div>
      </section>
    </div>
  );
};

export default Pricing;
