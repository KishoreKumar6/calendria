import React, { useState } from "react";
import satoshi from "@/public/fonts/Satoshi";
import Image from "next/image";
import section3leftside from "../public/assets/section3leftside.png";
import { contentData } from "@/content/home/home";

const Section3 = () => {
  const [activeJob, setActiveJob] = useState("Work");

  const job = [
    "Work",
    "Personal",
    "Education",
    "Management",
    "Marketing & Sales",
    "Customer Support",
  ];

  const jobMap = {
    Work: contentData.account,
    Personal: contentData.personal,
    Education: contentData.education,
    Management: contentData.management,
    "Marketing & Sales": contentData.market,
    "Customer Support": contentData.customer,
  };

  return (
    <div>
      <section className="mt-20 lg:mt-40 relative group">
        <div>
          <Image
            src={section3leftside}
            className="absolute -top-40 w-200 z-1 left-0 "
            alt="image"
          />
        </div>
        <div className="bg-linear-to-b from-white via-gray-100 to-white">
          <h2 className="text-3xl z-40 lg:text-5xl font-bold max-w-4xl text-center mx-auto leading-snug">
            Calendria's Support Every Aspect Of Your {""}
            <span className="bg-orange-100">Daily Life</span>
          </h2>
          <div className="flex gap-5 overflow-auto px-3 max-w-7xl mx-auto mt-10 ">
            {job.map((item, i) => (
              <div
                key={i}
                className="py-5 shrink-0 z-40"
                onClick={() => setActiveJob(item)}
              >
                <button
                  className={`text-xl border-2 hover:border-blue-600 flex gap-5 justify-center px-8 py-6 rounded-3xl  font-bold hover:cursor-pointer  bg-white  shadow-lg shrink-0 ${
                    activeJob === item
                      ? "text-blue-600 border-blue-600 border"
                      : "text-gray-500 border-gray-50"
                  }`}
                >
                  {item}
                </button>
              </div>
            ))}
          </div>

          {/* <div>
            {activeJob === "Work" && (
              <div className="flex overflow-auto gap-6 px-5 max-w-7xl mx-auto mt-5 lg:mt-15 py-4">
                {contentData.account.map((item, i) => (
                  <div
                    key={i}
                    className="border-gray-100 shadow-lg z-40 border justify-center px-7 py-5 rounded-3xl bg-white text-center"
                  >
                    <div className="">
                      <Image
                        src={item.icon}
                        className="lg:w-20 w-15 mx-auto"
                        alt="image"
                      />
                    </div>
                    <div className="text-lg lg:text-xl font-bold mt-5">
                      <h3>{item.title}</h3>
                    </div>
                    <div
                      className={`lg:text-md text-gray-600 w-60 lg:w-full mt-4 ${satoshi.className}`}
                    >
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {activeJob === "Personal" && (
              <div className="flex overflow-auto gap-6 px-5 max-w-7xl mx-auto mt-5 lg:mt-15 py-4">
                {contentData.personal.map((item, i) => (
                  <div
                    key={i}
                    className="border-gray-100 shadow-lg z-40 border justify-center px-7 py-3 pt-5 rounded-3xl bg-white text-center "
                  >
                    <div className="">
                      <Image
                        src={item.icon}
                        className="lg:w-20 w-15 mx-auto"
                        alt="image"
                      />
                    </div>
                    <div className="text-lg lg:text-xl font-bold mt-5">
                      <h3>{item.title}</h3>
                    </div>
                    <div
                      className={`lg:text-md text-gray-600 mt-4 w-60 lg:w-full ${satoshi.className}`}
                    >
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {activeJob === "Education" && (
              <div className="flex overflow-auto gap-6 px-5 max-w-7xl mx-auto mt-5 lg:mt-15 py-4">
                {contentData.education.map((item, i) => (
                  <div
                    key={i}
                    className="border-gray-100 shadow-lg z-40 border justify-center px-7 py-3 pt-5 rounded-3xl bg-white text-center"
                  >
                    <div className="">
                      <Image
                        src={item.icon}
                        className="lg:w-20 w-15 mx-auto"
                        alt="image"
                      />
                    </div>
                    <div className="text-lg lg:text-xl font-bold mt-5">
                      <h3>{item.title}</h3>
                    </div>
                    <div
                      className={`lg:text-md text-gray-600 w-60 lg:w-full mt-4 ${satoshi.className}`}
                    >
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {activeJob === "Management" && (
              <div className="flex overflow-auto gap-6 px-5 max-w-7xl mx-auto mt-5 lg:mt-15 py-4">
                {contentData.management.map((item, i) => (
                  <div
                    key={i}
                    className="border-gray-100 shadow-lg z-40 border justify-center px-7 py-3 pt-5 rounded-3xl bg-white text-center"
                  >
                    <div className="">
                      <Image
                        src={item.icon}
                        className="lg:w-20 w-15 mx-auto"
                        alt="image"
                      />
                    </div>
                    <div className="text-lg lg:text-xl font-bold mt-5">
                      <h3>{item.title}</h3>
                    </div>
                    <div
                      className={`lg:text-md text-gray-600 w-60 lg:w-full mt-4 ${satoshi.className}`}
                    >
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {activeJob === "Marketing & Sales" && (
              <div className="flex overflow-auto gap-6 px-5 max-w-7xl mx-auto mt-5 lg:mt-15 py-4">
                {contentData.market.map((item, i) => (
                  <div
                    key={i}
                    className="border-gray-100 shadow-lg z-40 border justify-center px-7 py-3 pt-5 rounded-3xl bg-white text-center"
                  >
                    <div className="">
                      <Image
                        src={item.icon}
                        className="lg:w-20 w-15 mx-auto"
                        alt="image"
                      />
                    </div>
                    <div className="text-lg lg:text-xl font-bold mt-5">
                      <h3>{item.title}</h3>
                    </div>
                    <div
                      className={`lg:text-md text-gray-600 w-60 lg:w-full mt-4 ${satoshi.className}`}
                    >
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {activeJob === "Customer Support" && (
              <div className="flex overflow-auto gap-6 px-5 max-w-7xl mx-auto mt-5 lg:mt-15 py-4">
                {contentData.customer.map((item, i) => (
                  <div
                    key={i}
                    className="border-gray-100 shadow-lg z-40 border justify-center px-7 py-3 pt-5 rounded-3xl bg-white text-center"
                  >
                    <div className="">
                      <Image
                        src={item.icon}
                        className="lg:w-20 w-15 mx-auto"
                        alt="image"
                      />
                    </div>
                    <div className="text-lg lg:text-xl font-bold mt-5">
                      <h3>{item.title}</h3>
                    </div>
                    <div className="lg:text-md text-gray-600 w-60 lg:w-full mt-4">
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div> */}
        </div>

        <div className="flex overflow-auto gap-6 px-5 max-w-7xl mx-auto mt-5 lg:mt-15 py-4">
          {jobMap[activeJob].map((item, i) => (
            <div
              key={i}
              className="border-gray-100 shadow-lg z-40 border justify-center px-7 py-5 rounded-3xl bg-white text-center"
            >
              <div>
                <Image
                  src={item.icon}
                  className="lg:w-20 w-15 mx-auto"
                  alt={item.title}
                />
              </div>
              <div className="text-lg lg:text-xl font-bold mt-5">
                <h3>{item.title}</h3>
              </div>
              <div
                className={`lg:text-md text-gray-600 w-60 lg:w-full mt-4 ${satoshi.className}`}
              >
                {item.desc}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10 flex justify-center  z-50">
          <button className="items-center flex gap-5 hover:cursor-pointer justify-center text-xl text-[#000DFF] hover:underline hover:text-violet-600 z-40">
            See More Templates{" "}
            <span>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 7L14 12L10 17"
                  stroke="url(#paint0_linear_9_509)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_9_509"
                    x1="10"
                    y1="7"
                    x2="16.8966"
                    y2="9.75862"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#6B73FF" />
                    <stop offset="1" stopColor="#000DFF" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default Section3;
