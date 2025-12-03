"use client";

import Image from "next/image";
import satoshi from "@/public/fonts/Satoshi";
import pinkPolygon from "../../public/pricingAssets/pinkPolygon.png";
import orangePolygon from "../../public/pricingAssets/orangePolygon.png";
import AppStore from "../../public/asset2/AppStore.png";
import starRating from "../../public/asset2/starRating.png";
import whiteApple from "../../public/pricingAssets/whiteApple.png";
import GooglePlay from "../../public/asset2/GooglePlay.png";
import Link from "next/link";
import Faq from "../../components/Faq";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import side1 from "../../public/assets/side1.png";
import { downloadContent } from "@/content/downloadPage/downloadPage";

const download = () => {
  return (
    <div>
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <Header />
      </div>

      <section className="relative">
        <div className="hidden lg:block">
          <Image
            src={orangePolygon}
            className="absolute -z-10 w-100 lg:w-60 lg:h-100 bottom-0 right-0"
            alt="image"
          />
        </div>
        <div className="hidden lg:block">
          <Image
            src={pinkPolygon}
            className="absolute -z-10 w-100 lg:w-60 lg:h-110 top-0 left-0"
            alt="image"
          />
        </div>
        <div className="pt-10 lg:pt-0 max-w-7xl mx-auto">
          <div className="relative z-20 pb-15 text-center px-3">
            <div className="lg:py-5 max-w-7xl mx-auto">
              <h1 className="leading-snug font-bold max-w-3xl mx-auto text-3xl lg:text-7xl">
                Your Day, Simplified Anytime,{" "}
                <span className="bg-orange-100">Anywhere </span>{" "}
              </h1>
              <p
                className={`lg:text-2xl max-w-3xl mx-auto mt-7 leading-snug ${satoshi.className}`}
              >
                Plan smarter, capture thoughts, track expenses, and stay mindful
                all in one beautifully designed app.
              </p>
              <p className="text-center text-xl font-semibold mt-10">
                Download Now For Free !
              </p>
              <div className="flex gap-4 justify-center mt-5 ">
                <Link
                  href="https://www.apple.com/app-store/"
                  className="flex justify-center lg:justify-start"
                >
                  <div className="flex items-center lg:w-47  gap-3 bg-black h-15 rounded-lg px-4 py-2 text-white">
                    {/* <img
                      src="https://icons8.com/icon/30840/apple-inc"
                      className="w-7 h-7"
                    /> */}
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
                      <p className="font-semibold lg:text-xl text-sm">
                        Google Play
                      </p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="lg:mt-15  mx-auto relative">
        <div className="bg-linear-to-b from-white via-gray-100 to-white">
          <h2 className="text-3xl lg:text-5xl font-bold max-w-7xl text-center mx-auto px-3">
            Why You’ll Love <span className="bg-orange-100">Calendria </span>
          </h2>
          <p className="text-center mt-5 text-lg px-3">
            All Your Daily Essentials in One Place
          </p>
          <div className="grid grid-cols-1 rounded-2xl sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-7xl mx-auto mt-12 px-3 lg:px-0">
            {downloadContent.calender.map((item, i) => (
              <div
                key={i}
                className="border border-gray-200  flex gap-5 px-8 py-7 rounded-4xl z-40 bg-white"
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

      <section>
        {/* {what client think} */}
        <div className="bg-linear-to-b from-white via-gray-50 to-white">
          <div className="relative z-20 text-center mt-10  px-3 pt-20 pb-20">
            <Image
              src={side1}
              className="absolute -z-10 w-100 lg:w-180 lg:h-180 top-0 left-0"
              alt="image"
            />

            <div className="max-w-7xl mx-auto">
              <h2 className="font-bold  text-3xl lg:text-6xl">
                What our <span className="bg-orange-100">client</span> think{" "}
                <br></br> about us?
              </h2>

              {/* <div className="flex gap-4 justify-center mt-5">
                <Link
                  href="https://www.apple.com/app-store/"
                  className="flex justify-center lg:justify-start"
                >
                  <div className="flex items-center w-40 gap-3 bg-black h-fit rounded-md px-3 py-1 text-white">
                    <img
                      src="https://www.freepnglogos.com/uploads/app-store-logo-png/apple-app-store-appstore-icon-png-image-purepng-transparent-4.png"
                      className="w-7 h-7"
                    />
                    <div>
                      <p className="text-[10px] text-left">Get it on</p>
                      <p>App Store</p>
                    </div>
                  </div>
                </Link>
                <Link
                  href="https://play.google.com/store/games?pli=1"
                  className="flex justify-center lg:justify-start"
                >
                  <div className="flex items-center w-40 gap-3 bg-black h-fit rounded-md px-3 py-1 text-white">
                    <img
                      src="https://freelogopng.com/images/all_img/1664285914google-play-logo-png.png"
                      className="w-7 h-7"
                    />
                    <div>
                      <p className="text-[10px] text-left">Get it on</p>
                      <p>Google Play</p>
                    </div>
                  </div>
                </Link>
              </div> */}

              <div className="md:flex md:justify-around lg:justify-between max-w-2xl mx-auto mt-13">
                <Link
                  href="https://www.apple.com/app-store/"
                  className="flex lg:block justify-center"
                >
                  <div className="flex gap-5">
                    <Image src={AppStore} className="w-13 h-13" alt="image" />
                    <div>
                      <div className="flex gap-4">
                        <p className="font-bold text-2xl">4.8</p>
                        <Image
                          src={starRating}
                          className="w-22 h-3 mt-2"
                          alt="image"
                        />
                      </div>
                      <p className="text-left">7k+ Reviews</p>
                    </div>
                  </div>
                </Link>
                <div className="border-r-2 hidden md:block border-gray-300"></div>
                <Link
                  href="https://play.google.com/store/games?pli=1"
                  className="flex lg:block justify-center"
                >
                  <div className="flex gap-5 mt-5 lg:mt-0">
                    <Image src={GooglePlay} className="w-13 h-13" alt="image" />
                    <div>
                      <div className="flex gap-4">
                        <p className="font-bold text-2xl">4.8</p>
                        <Image
                          src={starRating}
                          className="w-22 h-3 mt-2"
                          alt="image"
                        />
                      </div>
                      <p className="text-left">7k+ Reviews</p>
                    </div>
                  </div>
                </Link>
              </div>
              <div className="mt-20 -mb-20 grid md:grid-cols-2 grid-cols-1 lg:grid-cols-3 gap-5">
                {downloadContent.aboutUs.map((item, i) => (
                  <div
                    key={i}
                    className="border bg-white border-gray-200 rounded-2xl p-5"
                  >
                    <div className="flex justify-between">
                      <Image src={item.icon} className="w-30 h-7" alt="image" />
                      <p className="text-gray-500 text-sm">{item.date}</p>
                    </div>
                    <div className="text-gray-500 mt-5 text-left">
                      {item.title}
                    </div>
                    <p className="text-left mt-5 font-semibold">{item.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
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

export default download;
