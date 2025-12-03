"use client";
import Link from "next/link";
import Image from "next/image";
import Calendary from "../public/assets/calendary.png";
import BlueYellow from "../public/assets/blueyellow.png";
import header1 from "../public/assets/header1.png";
import header2 from "../public/assets/header2.png";
import header3 from "../public/assets/header3.png";
import header4 from "../public/assets/header4.png";
import women from "../public/asset2/women.png";
import women2 from "../public/asset2/women2.png";
import women3 from "../public/asset2/women3.png";
import header1small from "../public/assets/header1small.png";
import header2small from "../public/assets/header2Small.png";
import reminder from "../public/assets/reminder.png";
import expense from "../public/assets/expense.png";
import clashDisplay from "@/public/fonts/clashDisplay";
import satoshi from "@/public/fonts/Satoshi";
import Section1 from "../components/TrustUsPage";
import Section2 from "../components/CalendriaFeature";
import Section3 from "../components/CalendriaSupport";
import Section4 from "../components/DownloadCalendria";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import { useState } from "react";
import whiteApple from "../public/pricingAssets/whiteApple.png";
import ScrollableHeader from "../components/ScrollableHeader";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="mx-auto">
      {/* {Header} */}
      <div className="sticky top-0 z-50">
        <ScrollableHeader />
      </div>

      {/* {Hero section} */}
      <section className="px-2 relative ">
        <div>
          <div className="-z-1 absolute right-0  max-w-6xl">
            <Image
              src={BlueYellow}
              className="lg:w-240 lg:h-230  w-50 h-100"
              alt="blueyellow"
            />
          </div>
          <div
            className="absolute top-9 z-50 px-2 py-2 hover:bg-gray-100/20 rounded-full hover:cursor-pointer right-5 lg:hidden"
            onClick={() => setModalOpen(true)}
          >
            <Image
              width={20}
              height={20}
              src={"/asset2/Menu.png"}
              className="text-white w-10"
              alt="image"
            />
          </div>
          {modalOpen && (
            <div className="fixed inset-0 bg-black/50 bg-opacity-30 z-50">
              <div className="bg-white w-70 min-h-screen">
                <div className="flex justify-between items-center py-10 px-2">
                  <div className="flex gap-3">
                    <Image
                      src={Calendary}
                      className="w-10 lg:w-12"
                      alt="image"
                    />
                    <p className="text-[24px] items-center flex text-[#3843fe] font-bold">
                      Calendria
                    </p>
                  </div>

                  <div
                    className="font-bold hover:cursor-pointer px-2 py-1 rounded-full hover:bg-gray-100"
                    onClick={() => setModalOpen(false)}
                  >
                    X
                  </div>
                </div>

                <div className="px-5">
                  <div className="hover:bg-gray-100">
                    <Link
                      href="/download"
                      className="cursor-pointer transition-all duration-300  hover:text-black h-fit w-fit rounded-full px-3 py-2"
                    >
                      Download
                    </Link>
                  </div>
                  <div className="mt-3 hover:bg-gray-100">
                    <Link
                      href="/pricing"
                      className="cursor-pointer transition-all duration-300 font-medium  hover:text-black h-fit rounded-full shrink-0 px-3 py-2 "
                    >
                      Pricing
                    </Link>
                  </div>
                  {/* <div className="mt-3 hover:bg-gray-100">
                    <Link
                      href="/policy"
                      className="cursor-pointer transition-all duration-300 font-medium hover:text-black h-fit w-fit rounded-full px-3 py-2"
                    >
                      Policy
                    </Link>
                  </div> */}

                  <button className="text-white hover:bg-blue-700 transition-all duration-300 text-lg bg-blue-600 w-35 hover:cursor-pointer py-3 rounded-full mt-3">
                    <Link href="/contact">Contact Us</Link>
                  </button>
                </div>

                <div className="text-center absolute bottom-10 py-7 text-xs px-3">
                  <p className="text-blue-600">
                    @ 2025 Calendria. All rights reserved.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="flex max-w-7xl mx-auto justify-between">
          {/* {left} */}
          <div className="w-full lg:w-1/2 px-3 lg:px-0">
            <div className="flex lg:hidden gap-4 mt-11 lg:mt-5 lg:justify-start">
              <Image src={Calendary} className="w-10 lg:w-12" alt="image" />
              <p className="text-[24px] items-center flex text-[#3843fe] font-bold">
                Calendria
              </p>
            </div>
            <div className="lg:mt-35 mt-10">
              <h1
                className={`text-[40px] sm:text-4xl lg:w-full w-2/3 text-left lg:text-[68px] font-bold ${clashDisplay.className}`}
              >
                Simplified{" "}
                <span className="bg-orange-100 leading-snug">Productivity</span>{" "}
                <br className=""></br> App for All.
              </h1>
              <p
                className={`lg:text-[24px] text-xl mt-5 w-9/10 leading-snug ${satoshi.className}`}
              >
                Calendria Is Hub For Managing Productivity{" "}
                <br className="hidden lg:block"></br>Tasks Professionaly And
                Efficiently
              </p>
              <div className="flex gap-4 mt-5 ">
                <Link
                  href="https://www.apple.com/app-store/"
                  className="flex justify-center lg:justify-start"
                >
                  <div className="flex items-center lg:w-47 gap-3 bg-black h-15 rounded-lg px-4 py-2 text-white">
                    <Image src={whiteApple} className="w-8 h-8" alt="image" />
                    <div>
                      <p className="text-[10px] text-left">Get it on</p>
                      <p className="font-semibold lg:text-xl">App Store</p>
                    </div>
                  </div>
                </Link>
                <Link
                  href="https://play.google.com/store/games?pli=1"
                  className="flex justify-center lg:justify-start"
                >
                  <div className="flex items-center lg:w-47 gap-3 bg-black h-15 rounded-lg px-4 py-2 text-white">
                    <img
                      src="https://freelogopng.com/images/all_img/1664285914google-play-logo-png.png"
                      className="w-7 h-7"
                    />

                    <div>
                      <p className="text-[10px] text-left">Get it on</p>
                      <p className="font-semibold text-sm lg:text-xl">
                        Google Play
                      </p>
                    </div>
                  </div>
                </Link>
              </div>
              <p
                className={`text-gray-700 mt-10 lg:text-[20px] text-lg ${satoshi.className}`}
              >
                Already using Calendria?{" "}
                <Link href="#" className="text-violet-500 hover:underline">
                  Sign In
                </Link>
              </p>

              <div className="flex lg:justify-center">
                <div className="lg:flex relative gap-40 mx-auto lg:justify-center mt-10">
                  <div className="flex justify-center gap-40">
                    <div>
                      <Image
                        src={women}
                        className="absolute z-40 border-4 border-white left-0 w-17 h-17 rounded-full"
                        alt="image"
                      />
                      <Image
                        src={women2}
                        className="absolute -z-1 left-12 border-4 border-white w-17 h-17 rounded-full"
                        alt="image"
                      />
                      <Image
                        src={women3}
                        className="w-17 absolute left-23 -z-10 h-17 border-4 border-white rounded-full"
                        alt="image"
                      />
                    </div>
                    <div className="lg:hidden block border-gray-300 px-5 mt-3">
                      <p className="text-xl lg:text-[30px] font-black">2,291</p>
                      <p className="text-gray-500 text-md shrink-0">
                        Happy Customers
                      </p>
                    </div>
                  </div>
                  <div className="lg:flex justify-center mt-3 lg:mt-0">
                    <div className="hidden lg:block lg:border-r-2 border-gray-300 px-5">
                      <p className="text-xl lg:text-[30px] font-black">2,291</p>
                      <p className="text-gray-500 text-md shrink-0">
                        Happy Customers
                      </p>
                    </div>
                    <div className="px-5">
                      <p className="text-xl hidden lg:block lg:text-[30px] font-black">
                        4.8/5
                      </p>
                      <div className="flex gap-4">
                        <div className="flex">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                          >
                            <path
                              fill="#007BFF"
                              d="m7.325 18.923l1.24-5.313l-4.123-3.572l5.431-.47L12 4.557l2.127 5.01l5.43.47l-4.123 3.572l1.241 5.313L12 16.102z"
                            />
                          </svg>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                          >
                            <path
                              fill="#007BFF"
                              d="m7.325 18.923l1.24-5.313l-4.123-3.572l5.431-.47L12 4.557l2.127 5.01l5.43.47l-4.123 3.572l1.241 5.313L12 16.102z"
                            />
                          </svg>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                          >
                            <path
                              fill="#007BFF"
                              d="m7.325 18.923l1.24-5.313l-4.123-3.572l5.431-.47L12 4.557l2.127 5.01l5.43.47l-4.123 3.572l1.241 5.313L12 16.102z"
                            />
                          </svg>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                          >
                            <path
                              fill="#007BFF"
                              d="m7.325 18.923l1.24-5.313l-4.123-3.572l5.431-.47L12 4.557l2.127 5.01l5.43.47l-4.123 3.572l1.241 5.313L12 16.102z"
                            />
                          </svg>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                          >
                            <path
                              fill="#808080"
                              d="m8.85 16.825l3.15-1.9l3.15 1.925l-.825-3.6l2.775-2.4l-3.65-.325l-1.45-3.4l-1.45 3.375l-3.65.325l2.775 2.425zm3.15-.723l-3.63 2.192q-.16.079-.297.064q-.136-.016-.265-.094q-.13-.08-.196-.226t-.012-.319l.966-4.11l-3.195-2.77q-.135-.11-.178-.263t.019-.293t.165-.23q.104-.087.28-.118l4.216-.368l1.644-3.892q.068-.165.196-.238T12 5.364t.288.073t.195.238l1.644 3.892l4.215.368q.177.03.281.119q.104.088.166.229q.061.14.018.293t-.178.263l-3.195 2.77l.966 4.11q.056.171-.011.318t-.197.226q-.128.08-.265.095q-.136.015-.296-.064zm0-3.852"
                            />
                          </svg>
                        </div>
                        <p className="text-xl lg:hidden block lg:text-[30px] font-black">
                          4.8/5
                        </p>
                        <p className="text-lg text-gray-500">Ratings</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* {right} */}
          <div className="hidden w-full relative lg:block">
            {/* {header} */}
            {/* <div
              className={`absolute z-70 shrink-0 right-0 max-w-[700] mr-7 top-5 text-white font-bold flex gap-5 lg:text-lg`}
            >
              <Link
                href="/download"
                className="cursor-pointer transition-all duration-300 hover:bg-white hover:text-black font-medium h-fit w-fit rounded-full px-3 py-2"
              >
                Download
              </Link>
              <Link
                href="/pricing"
                className="cursor-pointer transition-all duration-300  hover:bg-white hover:text-black font-medium h-fit rounded-full shrink-0 px-3 py-2"
              >
                Pricing
              </Link>
              <Link href="/contact">
                <button
                  className={`text-blue-600 hover:bg-gray-300 transition-all duration-300 text-md bg-white w-35 hover:cursor-pointer py-2 rounded-full ${satoshi.className}`}
                >
                  Contact Us
                </button>
              </Link>
            </div> */}
            {/* {cards} */}
            <div className="w-full mt-30">
              <div className="flex absolute left-5 justify-center -mb-15">
                <Image src={header1} alt="header1" className="w-100" />
                <Image
                  src={header1small}
                  className="w-20 h-20 mt-15"
                  alt="image"
                />
              </div>
              <div className="flex absolute right-0 top-73 justify-center -mb-15">
                <div>
                  <Image
                    src={header2small}
                    className="w-22 h-20 mt-15"
                    alt="image"
                  />
                  <p className="text-black font-semibold text-sm text-center -mt-2">
                    Notes
                  </p>
                </div>
                <Image src={header2} alt="header1" className="w-110" />
              </div>
              <div className="flex absolute bottom-49 justify-center -mb-15">
                <Image src={header3} alt="header1" className="w-110" />
                <Image src={expense} className="w-20 h-20 mt-7" alt="image" />
              </div>
              <div className="flex absolute bottom-5 right-0 justify-center">
                <div>
                  <Image
                    src={reminder}
                    className="w-20 h-20 mt-7 "
                    alt="image"
                  />
                  <p className="text-black font-semibold text-sm text-center -mt-2">
                    Reminder
                  </p>
                </div>
                <Image src={header4} alt="header1" className="w-110 h-45" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* {images and content} */}
      <div>
        <Section1 />
      </div>

      {/* {grid box view} */}
      <div>
        <Section2 />
      </div>

      {/* {Switching tabs} */}
      <div>
        <Section3 />
      </div>

      {/* {imageSliding} */}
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
    </div>
  );
}
