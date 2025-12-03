import React from "react";
import pinkPolygon from "../public/pricingAssets/pinkPolygon.png";
import orangePolygon from "../public/pricingAssets/orangePolygon.png";
import satoshi from "@/public/fonts/Satoshi";
import Image from "next/image";

const FreePlan = () => {
  return (
    <div>
      <section>
        <div className="bg-gray-50 lg:pt-15">
          <div className="relative z-20 text-center px-3">
            <div className="hidden lg:block">
              <Image
                src={orangePolygon}
                className="absolute -z-10 w-100 lg:w-50 lg:h-90 bottom-0 right-0"
                alt="image"
              />
            </div>
            <div className="hidden lg:block">
              <Image
                src={pinkPolygon}
                className="absolute -z-10 w-100 lg:w-50 lg:h-90 top-0 left-0"
                alt="image"
              />
            </div>
            <div className="max-w-7xl py-20 mx-auto">
              <h2 className="font-bold text-3xl lg:text-6xl">
                Lifetime <span className="bg-orange-100"> Free Plan </span> -
                Always Yours
              </h2>
              <p
                className={`lg:text-2xl max-w-3xl mx-auto mt-7 leading-snug ${satoshi.className}`}
              >
                Enjoy core features like Notes, Calendar, Journal, and Reminders
                at absolutely no cost. No hidden charges, no expiry — just
                simple, reliable productivity.
              </p>
              <button className="bg-[#3843FF] mt-10 text-white w-60 hover:cursor-pointer hover:bg-blue-800 py-3 rounded-4xl font-semibold">
                Start With Free Plan
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FreePlan;
