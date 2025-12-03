"use client";

import { useEffect, useState } from "react";
// import NoInternet from "./NoInternet";
import noInternet from "../public/assets/noInternet.png";
import Link from "next/link";
import Image from "next/image";
import side1 from "../public/assets/side1.png";
import side2 from "../public/assets/side2.png";
import Calendary from "../public/assets/calendary.png";

export default function NetworkWrapper({ children }) {
  const handleReloadPage = () => {
    window.location.reload();
  };

  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const updateStatus = () => setIsOnline(navigator.onLine);

    window.addEventListener("online", updateStatus);
    window.addEventListener("offline", updateStatus);

    updateStatus();
    return () => {
      window.removeEventListener("online", updateStatus);
      window.removeEventListener("offline", updateStatus);
    };
  }, []);

  if (isOnline) {
    return children;
  }

  //   return <NoInternet />;
  return (
    <div className="px-3 lg:px-0">
      <div className="sticky top-0 z-50">
        <div className=" bg-white border-b border-gray-300 px-3">
          <section className="lg:max-w-[1400px] 2xl:max-w-[1700px] mx-auto bg-white">
            <div className="flex justify-between bg-white">
              <div
                className="flex gap-4 py-4 hover:cursor-pointer"
              >
                <Image src={Calendary} className="w-10 lg:w-12" alt="image" />
                <p className="text-[24px] items-center flex text-[#3843fe] font-bold">
                  Calendria
                </p>
              </div>

              <div
                className={`shrink-0 max-w-[700] mr-7 hidden top-10 text-white sm:flex items-center gap-5 lg:text-lg `}
              >
                <button className="text-white hover:bg-blue-800 transition-all duration-300 text-lg bg-[#3843FF] w-40 hover:cursor-pointer py-2 rounded-full">
                  <Link href="/contact">Contact Us</Link>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
      <div className="max-w-7xl mx-auto flex flex-col items-center mt-5 ">
        <div className="hidden lg:block">
          <Image
            src={side2}
            className="absolute -z-10 w-100 lg:w-100 lg:h-100 bottom-20 right-0"
            alt="image"
          />
        </div>
        <div className="">
          <Image
            src={side1}
            className="absolute -z-10 w-100 lg:w-100 lg:h-100 bottom-20 left-0 "
            alt="image"
          />
        </div>
        <div className="mt-20 lg:mt-0">
          <Image src={noInternet} className="w-90" alt="image" />
        </div>
        <p className="text-2xl lg:text-[40px] font-bold">
          You’re <span className="bg-orange-100">Offline</span> Right Now
        </p>
        <p className="lg:text-[20px] mt-3 text-center">
          It seems you’ve lost your internet connection.<br></br> Check your
          network and try again once you’re back online.
        </p>

        <button
          className="bg-[#3843FF] mt-5 px-7 py-3 rounded-4xl font-bold hover:cursor-pointer hover:bg-blue-700 text-white"
          onClick={handleReloadPage}
        >
          Refresh Page
        </button>

        <div className="absolute bottom-0 max-w-7xl mx-auto w-full">
          <div className="border-t  py-10 border-gray-300  ">
            <p className="text-center">
              © 2025 Calendria. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
